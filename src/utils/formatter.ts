import { FormatRules, ParsedDocument } from '../types';

export function formatDocument(document: ParsedDocument, rules: FormatRules): string {
  const parser = new DOMParser();
  const doc = parser.parseFromString(document.html, 'text/html');
  const body = doc.body;
  
  body.querySelectorAll('h1, h2, h3, h4, h5, h6').forEach((heading) => {
    const level = parseInt(heading.tagName.charAt(1));
    const size = getTitleSize(level, rules);
    (heading as HTMLElement).style.cssText = `
      font-family: ${rules.titleFontFamily}, sans-serif;
      font-size: ${size}px;
      font-weight: bold;
      color: #1e293b;
      margin-top: ${level === 1 ? '24px' : '16px'};
      margin-bottom: 12px;
      line-height: 1.3;
    `;
  });
  
  body.querySelectorAll('p').forEach((paragraph) => {
    const element = paragraph as HTMLElement;
    element.style.cssText = `
      font-family: ${rules.fontFamily}, serif;
      font-size: ${rules.fontSize}pt;
      line-height: ${rules.lineSpacing};
      margin-bottom: ${rules.paragraphSpacing}px;
      text-indent: ${rules.firstLineIndent ? '2em' : '0'};
      color: #334155;
    `;
  });
  
  body.querySelectorAll('ul, ol').forEach((list) => {
    const element = list as HTMLElement;
    element.style.cssText = `
      font-family: ${rules.fontFamily}, serif;
      font-size: ${rules.fontSize}pt;
      line-height: ${rules.lineSpacing};
      margin-bottom: ${rules.paragraphSpacing}px;
      padding-left: 2em;
    `;
  });
  
  body.querySelectorAll('table').forEach((table) => {
    const element = table as HTMLElement;
    element.style.cssText = `
      width: 100%;
      border-collapse: collapse;
      margin: 16px 0;
      font-size: ${rules.fontSize}pt;
    `;
  });
  
  body.querySelectorAll('td, th').forEach((cell) => {
    const element = cell as HTMLElement;
    element.style.cssText = `
      border: 1px solid #e2e8f0;
      padding: 8px 12px;
      font-family: ${rules.fontFamily}, serif;
    `;
  });
  
  return body.innerHTML;
}

function getTitleSize(level: number, rules: FormatRules): number {
  switch (level) {
    case 1:
      return rules.titleFontSizes.h1;
    case 2:
      return rules.titleFontSizes.h2;
    case 3:
      return rules.titleFontSizes.h3;
    default:
      return rules.titleFontSizes.h3;
  }
}

export function generateFormattedPreview(html: string, rules: FormatRules): string {
  return `
    <div class="document-preview formatted" style="
      font-family: ${rules.fontFamily}, serif;
      line-height: ${rules.lineSpacing};
      padding: 24px;
      max-width: 800px;
      margin: 0 auto;
      background: white;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      border-radius: 8px;
      color: #334155;
    ">
      ${html}
    </div>
  `;
}
