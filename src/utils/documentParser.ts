import mammoth from 'mammoth';
import { ParsedDocument, DocumentStructure } from '../types';

export async function parseDocument(file: File): Promise<ParsedDocument> {
  try {
    const arrayBuffer = await file.arrayBuffer();
    const result = await mammoth.convertToHtml({ arrayBuffer });
    
    const structure = extractStructure(result.value);
    const metadata = calculateMetadata(result.value, structure);
    
    return {
      html: result.value,
      structure,
      metadata,
    };
  } catch (error) {
    throw new Error(`文档解析失败: ${error instanceof Error ? error.message : '未知错误'}`);
  }
}

function extractStructure(html: string): DocumentStructure[] {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');
  const elements = doc.body.children;
  
  const structure: DocumentStructure[] = [];
  
  for (let i = 0; i < elements.length; i++) {
    const element = elements[i];
    const tagName = element.tagName.toLowerCase();
    
    if (tagName.startsWith('h') && tagName.length === 2) {
      const level = parseInt(tagName.charAt(1));
      if (level >= 1 && level <= 6) {
        structure.push({
          type: 'heading',
          level,
          content: element.textContent || '',
          html: element.outerHTML,
        });
      }
    } else if (tagName === 'p') {
      structure.push({
        type: 'paragraph',
        content: element.textContent || '',
        html: element.outerHTML,
      });
    } else if (tagName === 'ul' || tagName === 'ol') {
      structure.push({
        type: 'list',
        content: element.textContent || '',
        html: element.outerHTML,
      });
    } else if (tagName === 'table') {
      structure.push({
        type: 'table',
        content: element.textContent || '',
        html: element.outerHTML,
      });
    }
  }
  
  return structure;
}

function calculateMetadata(html: string, structure: DocumentStructure[]): ParsedDocument['metadata'] {
  const text = html.replace(/<[^>]*>/g, '');
  const wordCount = text.replace(/\s/g, '').length;
  const paragraphCount = structure.filter(s => s.type === 'paragraph').length;
  const headingCount = structure.filter(s => s.type === 'heading').length;
  
  return {
    wordCount,
    paragraphCount,
    headingCount,
  };
}

export function generatePreview(html: string): string {
  return `
    <div class="document-preview" style="
      font-family: 'Times New Roman', '思源黑体', serif;
      line-height: 1.6;
      padding: 20px;
      max-width: 800px;
      margin: 0 auto;
      background: white;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      border-radius: 8px;
    ">
      ${html}
    </div>
  `;
}
