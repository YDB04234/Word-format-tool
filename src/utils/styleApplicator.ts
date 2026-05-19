import { ExtractedStyles, TemplateStyle } from './styleExtractor';
import { ParsedDocument } from '../types';

export function applyTemplateStyles(
  document: ParsedDocument,
  templateStyles: ExtractedStyles
): string {
  const parser = new DOMParser();
  const doc = parser.parseFromString(document.html, 'text/html');
  const body = doc.body;
  
  body.querySelectorAll('h1, h2, h3, h4, h5, h6').forEach((heading) => {
    const level = parseInt(heading.tagName.charAt(1));
    const templateHeading = templateStyles.headingStyles[level] || templateStyles.headingStyles[1];
    
    if (templateHeading) {
      applyHeadingStyle(heading as HTMLElement, templateHeading);
    }
  });
  
  body.querySelectorAll('p').forEach((paragraph) => {
    applyParagraphStyle(paragraph as HTMLElement, templateStyles.defaultParagraphStyle);
  });
  
  body.querySelectorAll('ul, ol').forEach((list) => {
    const element = list as HTMLElement;
    element.style.cssText = `
      font-family: ${templateStyles.defaultParagraphStyle.fontFamily}, serif;
      font-size: ${templateStyles.defaultParagraphStyle.fontSize}pt;
      line-height: ${templateStyles.defaultParagraphStyle.lineSpacing};
      margin-bottom: ${templateStyles.defaultParagraphStyle.paragraphSpacing}px;
      padding-left: 2em;
    `;
  });
  
  return body.innerHTML;
}

function applyHeadingStyle(element: HTMLElement, style: TemplateStyle): void {
  let cssText = `
    font-family: ${style.fontFamily}, sans-serif !important;
    font-size: ${style.fontSize}pt !important;
    font-weight: bold !important;
    line-height: ${style.lineSpacing} !important;
    margin-top: ${style.marginTop}px !important;
    margin-bottom: ${style.marginBottom}px !important;
    text-align: ${style.alignment} !important;
  `;
  
  if (style.fontColor) {
    cssText += `color: #${style.fontColor} !important;`;
  }
  
  element.style.cssText = cssText;
}

function applyParagraphStyle(element: HTMLElement, style: TemplateStyle): void {
  let cssText = `
    font-family: ${style.fontFamily}, serif;
    font-size: ${style.fontSize}pt;
    line-height: ${style.lineSpacing};
    margin-bottom: ${style.paragraphSpacing}px;
    text-align: ${style.alignment};
  `;
  
  if (style.firstLineIndent && style.firstLineIndent > 0) {
    cssText += `text-indent: ${style.firstLineIndent}pt;`;
  }
  
  element.style.cssText = cssText;
}

export function generateStyledPreview(
  html: string,
  templateStyles: ExtractedStyles
): string {
  const defaultStyle = templateStyles.defaultParagraphStyle;
  const h1Style = templateStyles.headingStyles[1] || { fontSize: 22, bold: true, fontFamily: '思源黑体', alignment: 'left', lineSpacing: 1.5, paragraphSpacing: 12, marginTop: 24, marginBottom: 12 };
  const h2Style = templateStyles.headingStyles[2] || { fontSize: 18, bold: true, fontFamily: '思源黑体', alignment: 'left', lineSpacing: 1.5, paragraphSpacing: 10, marginTop: 16, marginBottom: 8 };
  const h3Style = templateStyles.headingStyles[3] || { fontSize: 16, bold: true, fontFamily: '思源黑体', alignment: 'left', lineSpacing: 1.5, paragraphSpacing: 8, marginTop: 12, marginBottom: 6 };
  
  return `
    <style>
      .template-preview h1 {
        font-family: ${h1Style.fontFamily}, sans-serif !important;
        font-size: ${h1Style.fontSize}pt !important;
        font-weight: bold !important;
        line-height: ${defaultStyle.lineSpacing} !important;
        margin-top: ${h1Style.marginTop}px !important;
        margin-bottom: ${h1Style.marginBottom}px !important;
        color: ${h1Style.fontColor ? '#' + h1Style.fontColor : '#1e293b'} !important;
        text-align: ${h1Style.alignment} !important;
      }
      .template-preview h2 {
        font-family: ${h2Style.fontFamily}, sans-serif !important;
        font-size: ${h2Style.fontSize}pt !important;
        font-weight: bold !important;
        line-height: ${defaultStyle.lineSpacing} !important;
        margin-top: ${h2Style.marginTop}px !important;
        margin-bottom: ${h2Style.marginBottom}px !important;
        color: ${h2Style.fontColor ? '#' + h2Style.fontColor : '#334155'} !important;
        text-align: ${h2Style.alignment} !important;
      }
      .template-preview h3 {
        font-family: ${h3Style.fontFamily}, sans-serif !important;
        font-size: ${h3Style.fontSize}pt !important;
        font-weight: bold !important;
        line-height: ${defaultStyle.lineSpacing} !important;
        margin-top: ${h3Style.marginTop}px !important;
        margin-bottom: ${h3Style.marginBottom}px !important;
        color: ${h3Style.fontColor ? '#' + h3Style.fontColor : '#475569'} !important;
        text-align: ${h3Style.alignment} !important;
      }
      .template-preview p {
        font-family: ${defaultStyle.fontFamily}, serif;
        font-size: ${defaultStyle.fontSize}pt;
        line-height: ${defaultStyle.lineSpacing};
        margin-bottom: ${defaultStyle.paragraphSpacing}px;
        text-align: ${defaultStyle.alignment};
        ${defaultStyle.firstLineIndent && defaultStyle.firstLineIndent > 0 ? `text-indent: ${defaultStyle.firstLineIndent}pt;` : ''}
      }
      .template-preview ul, .template-preview ol {
        font-family: ${defaultStyle.fontFamily}, serif;
        font-size: ${defaultStyle.fontSize}pt;
        line-height: ${defaultStyle.lineSpacing};
        padding-left: 2em;
      }
    </style>
    <div class="template-preview" style="
      padding: 24px;
      background: white;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      border-radius: 8px;
    ">
      ${html}
    </div>
  `;
}
