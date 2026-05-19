import { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType } from 'docx';
import JSZip from 'jszip';
import { FormatRules, ParsedDocument } from '../types';

export async function generateDocx(html: string, filename: string, rules: FormatRules): Promise<Blob> {
  const doc = parseHtmlToDocx(html, rules);
  return await Packer.toBlob(doc);
}

export function downloadFile(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export async function downloadBatch(
  files: Array<{ html: string; filename: string; rules: FormatRules }>,
  onProgress?: (progress: number) => void
): Promise<Blob> {
  const zip = new JSZip();
  
  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    const doc = parseHtmlToDocx(file.html, file.rules);
    const blob = await Packer.toBlob(doc);
    zip.file(file.filename, blob);
    
    if (onProgress) {
      onProgress(((i + 1) / files.length) * 100);
    }
  }
  
  return await zip.generateAsync({ type: 'blob' });
}

function parseHtmlToDocx(html: string, rules: FormatRules): Document {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');
  const paragraphs: Paragraph[] = [];
  
  const processNode = (node: Node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const text = node.textContent?.trim();
      if (text) {
        paragraphs.push(createParagraph(text, rules));
      }
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      const element = node as HTMLElement;
      const tagName = element.tagName.toLowerCase();
      
      if (tagName === 'h1') {
        paragraphs.push(createHeading(element.textContent || '', 1, rules));
      } else if (tagName === 'h2') {
        paragraphs.push(createHeading(element.textContent || '', 2, rules));
      } else if (tagName === 'h3') {
        paragraphs.push(createHeading(element.textContent || '', 3, rules));
      } else if (tagName === 'p') {
        paragraphs.push(createParagraph(element.textContent || '', rules));
      } else if (tagName === 'ul' || tagName === 'ol') {
        element.querySelectorAll('li').forEach((li) => {
          paragraphs.push(createListItem(li.textContent || '', rules));
        });
      }
    }
  };
  
  doc.body.childNodes.forEach(processNode);
  
  if (paragraphs.length === 0) {
    paragraphs.push(createParagraph('', rules));
  }
  
  return new Document({
    sections: [{
      properties: {},
      children: paragraphs,
    }],
  });
}

function createParagraph(text: string, rules: FormatRules): Paragraph {
  return new Paragraph({
    children: [
      new TextRun({
        text,
        font: rules.fontFamily,
        size: rules.fontSize * 2,
      }),
    ],
    spacing: {
      line: rules.lineSpacing * 240,
      after: rules.paragraphSpacing * 20,
    },
    indent: rules.firstLineIndent ? {
      firstLine: rules.fontSize * 10,
    } : undefined,
  });
}

function createHeading(text: string, level: number, rules: FormatRules): Paragraph {
  const headingLevel = [HeadingLevel.HEADING_1, HeadingLevel.HEADING_2, HeadingLevel.HEADING_3][level - 1];
  const size = [rules.titleFontSizes.h1, rules.titleFontSizes.h2, rules.titleFontSizes.h3][level - 1];
  
  return new Paragraph({
    children: [
      new TextRun({
        text,
        bold: true,
        font: rules.titleFontFamily,
        size: size * 2,
      }),
    ],
    heading: headingLevel,
    spacing: {
      before: level === 1 ? 400 : 300,
      after: 200,
    },
  });
}

function createListItem(text: string, rules: FormatRules): Paragraph {
  return new Paragraph({
    children: [
      new TextRun({
        text: `• ${text}`,
        font: rules.fontFamily,
        size: rules.fontSize * 2,
      }),
    ],
    spacing: {
      line: rules.lineSpacing * 240,
      after: rules.paragraphSpacing * 10,
    },
  });
}
