import JSZip from 'jszip';

export interface TemplateStyle {
  fontFamily: string;
  fontSize: number;
  fontColor?: string;
  bold?: boolean;
  italic?: boolean;
  alignment: 'left' | 'center' | 'right' | 'justify';
  lineSpacing: number;
  paragraphSpacing: number;
  firstLineIndent?: number;
  marginTop: number;
  marginBottom: number;
}

export interface ExtractedStyles {
  defaultParagraphStyle: TemplateStyle;
  headingStyles: {
    [level: number]: TemplateStyle;
  };
  listStyles?: TemplateStyle;
}

export async function extractStylesFromDocx(file: File): Promise<ExtractedStyles> {
  try {
    const arrayBuffer = await file.arrayBuffer();
    const zip = await JSZip.loadAsync(arrayBuffer);
    
    const stylesXml = await zip.file('word/styles.xml')?.async('string');
    const documentXml = await zip.file('word/document.xml')?.async('string');
    
    if (!stylesXml || !documentXml) {
      throw new Error('无法读取文档样式');
    }

    const defaultStyle = extractDefaultParagraphStyle(stylesXml);
    const headingStyles = extractHeadingStyles(stylesXml);
    const firstParagraphStyle = extractFirstParagraphStyle(documentXml);

    return {
      defaultParagraphStyle: firstParagraphStyle || defaultStyle,
      headingStyles,
    };
  } catch (error) {
    console.error('样式提取失败:', error);
    throw new Error(`样式提取失败: ${error instanceof Error ? error.message : '未知错误'}`);
  }
}

function extractDefaultParagraphStyle(stylesXml: string): TemplateStyle {
  const parser = new DOMParser();
  const doc = parser.parseFromString(stylesXml, 'text/xml');
  
  const defaultStyle: TemplateStyle = {
    fontFamily: '思源黑体',
    fontSize: 12,
    alignment: 'left',
    lineSpacing: 1.5,
    paragraphSpacing: 8,
    marginTop: 0,
    marginBottom: 8,
  };

  const styleElements = doc.getElementsByTagName('w:style');
  
  for (let i = 0; i < styleElements.length; i++) {
    const style = styleElements[i];
    const styleId = style.getAttribute('w:styleId');
    const type = style.getAttribute('w:type');
    
    if (type === 'paragraph' && styleId === 'Normal') {
      const pPr = style.getElementsByTagName('w:pPr')[0];
      const rPr = style.getElementsByTagName('w:rPr')[0];
      
      if (pPr) {
        const spacing = pPr.getElementsByTagName('w:spacing')[0];
        if (spacing) {
          const line = spacing.getAttribute('w:line');
          const lineRule = spacing.getAttribute('w:lineRule');
          if (line) {
            const lineValue = parseInt(line);
            if (lineRule === 'auto') {
              defaultStyle.lineSpacing = lineValue / 240;
            } else {
              defaultStyle.lineSpacing = lineValue / 240;
            }
          }
          
          const before = spacing.getAttribute('w:before');
          const after = spacing.getAttribute('w:after');
          if (before) defaultStyle.marginTop = Math.round(parseInt(before) / 20);
          if (after) {
            defaultStyle.paragraphSpacing = Math.round(parseInt(after) / 20);
            defaultStyle.marginBottom = Math.round(parseInt(after) / 20);
          }
          
          const firstLine = spacing.getAttribute('w:firstLine');
          if (firstLine) {
            defaultStyle.firstLineIndent = Math.round(parseInt(firstLine) / 20);
          }
        }
        
        const jc = pPr.getElementsByTagName('w:jc')[0];
        if (jc) {
          const val = jc.getAttribute('w:val');
          defaultStyle.alignment = mapAlignment(val || 'left');
        }
      }
      
      if (rPr) {
        const rFonts = rPr.getElementsByTagName('w:rFonts')[0];
        if (rFonts) {
          const ascii = rFonts.getAttribute('w:eastAsia') || rFonts.getAttribute('w:ascii');
          if (ascii) defaultStyle.fontFamily = ascii;
        }
        
        const sz = rPr.getElementsByTagName('w:sz')[0];
        if (sz) {
          const size = sz.getAttribute('w:val');
          if (size) defaultStyle.fontSize = Math.round(parseInt(size) / 2);
        }
        
        const color = rPr.getElementsByTagName('w:color')[0];
        if (color) {
          defaultStyle.fontColor = color.getAttribute('w:val') || undefined;
        }
        
        const b = rPr.getElementsByTagName('w:b')[0];
        if (b) defaultStyle.bold = true;
        
        const i = rPr.getElementsByTagName('w:i')[0];
        if (i) defaultStyle.italic = true;
      }
      
      break;
    }
  }
  
  return defaultStyle;
}

function extractHeadingStyles(stylesXml: string): { [level: number]: TemplateStyle } {
  const parser = new DOMParser();
  const doc = parser.parseFromString(stylesXml, 'text/xml');
  
  const headingStyles: { [level: number]: TemplateStyle } = {};
  
  const styleElements = doc.getElementsByTagName('w:style');
  
  for (let i = 0; i < styleElements.length; i++) {
    const style = styleElements[i];
    const styleId = style.getAttribute('w:styleId') || '';
    const type = style.getAttribute('w:type');
    
    if (type === 'paragraph' && styleId.match(/Heading\d?|heading\d?/i)) {
      const levelMatch = styleId.match(/(\d+)/);
      const level = levelMatch ? parseInt(levelMatch[1]) : 1;
      
      if (level >= 1 && level <= 3) {
        const headingStyle: TemplateStyle = {
          fontFamily: '思源黑体',
          fontSize: 16 - (level - 1) * 2,
          bold: true,
          alignment: 'left',
          lineSpacing: 1.5,
          paragraphSpacing: 12,
          marginTop: 16,
          marginBottom: 8,
        };
        
        const rPr = style.getElementsByTagName('w:rPr')[0];
        if (rPr) {
          const rFonts = rPr.getElementsByTagName('w:rFonts')[0];
          if (rFonts) {
            const ascii = rFonts.getAttribute('w:eastAsia') || rFonts.getAttribute('w:ascii');
            if (ascii) headingStyle.fontFamily = ascii;
          }
          
          const sz = rPr.getElementsByTagName('w:sz')[0];
          if (sz) {
            const size = sz.getAttribute('w:val');
            if (size) headingStyle.fontSize = Math.round(parseInt(size) / 2);
          }
        }
        
        const pPr = style.getElementsByTagName('w:pPr')[0];
        if (pPr) {
          const spacing = pPr.getElementsByTagName('w:spacing')[0];
          if (spacing) {
            const before = spacing.getAttribute('w:before');
            const after = spacing.getAttribute('w:after');
            if (before) headingStyle.marginTop = Math.round(parseInt(before) / 20);
            if (after) headingStyle.marginBottom = Math.round(parseInt(after) / 20);
          }
        }
        
        headingStyles[level] = headingStyle;
      }
    }
  }
  
  if (Object.keys(headingStyles).length === 0) {
    headingStyles[1] = {
      fontFamily: '思源黑体',
      fontSize: 22,
      bold: true,
      alignment: 'left',
      lineSpacing: 1.5,
      paragraphSpacing: 12,
      marginTop: 24,
      marginBottom: 12,
    };
    headingStyles[2] = {
      fontFamily: '思源黑体',
      fontSize: 18,
      bold: true,
      alignment: 'left',
      lineSpacing: 1.5,
      paragraphSpacing: 10,
      marginTop: 16,
      marginBottom: 8,
    };
    headingStyles[3] = {
      fontFamily: '思源黑体',
      fontSize: 16,
      bold: true,
      alignment: 'left',
      lineSpacing: 1.5,
      paragraphSpacing: 8,
      marginTop: 12,
      marginBottom: 6,
    };
  }
  
  return headingStyles;
}

function extractFirstParagraphStyle(documentXml: string): TemplateStyle | null {
  const parser = new DOMParser();
  const doc = parser.parseFromString(documentXml, 'text/xml');
  
  const body = doc.getElementsByTagName('w:body')[0];
  if (!body) return null;
  
  const firstPara = body.getElementsByTagName('w:p')[0];
  if (!firstPara) return null;
  
  const pPr = firstPara.getElementsByTagName('w:pPr')[0];
  if (!pPr) return null;
  
  const style: TemplateStyle = {
    fontFamily: '思源黑体',
    fontSize: 12,
    alignment: 'left',
    lineSpacing: 1.5,
    paragraphSpacing: 8,
    marginTop: 0,
    marginBottom: 8,
  };
  
  const spacing = pPr.getElementsByTagName('w:spacing')[0];
  if (spacing) {
    const line = spacing.getAttribute('w:line');
    const lineRule = spacing.getAttribute('w:lineRule');
    if (line) {
      const lineValue = parseInt(line);
      if (lineRule === 'auto') {
        style.lineSpacing = lineValue / 240;
      } else {
        style.lineSpacing = lineValue / 240;
      }
    }
    
    const before = spacing.getAttribute('w:before');
    const after = spacing.getAttribute('w:after');
    if (before) style.marginTop = Math.round(parseInt(before) / 20);
    if (after) {
      style.paragraphSpacing = Math.round(parseInt(after) / 20);
      style.marginBottom = Math.round(parseInt(after) / 20);
    }
    
    const firstLine = spacing.getAttribute('w:firstLine');
    if (firstLine) {
      style.firstLineIndent = Math.round(parseInt(firstLine) / 20);
    }
  }
  
  const jc = pPr.getElementsByTagName('w:jc')[0];
  if (jc) {
    const val = jc.getAttribute('w:val');
    style.alignment = mapAlignment(val || 'left');
  }
  
  return style;
}

function mapAlignment(val: string): 'left' | 'center' | 'right' | 'justify' {
  switch (val) {
    case 'center':
      return 'center';
    case 'right':
      return 'right';
    case 'both':
      return 'justify';
    default:
      return 'left';
  }
}
