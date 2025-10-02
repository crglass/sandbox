import { IKnowledgeObjectDocument } from '../models/KnowledgeObject';

type ExportFormat = 'pdf' | 'html' | 'markdown';

export interface ExportRequest {
  format: ExportFormat;
  metadata?: Record<string, unknown>;
}

const formatTitle = (format: ExportFormat) => format.toUpperCase();

export const generateCollectionReport = (
  format: ExportFormat,
  metadata: Record<string, unknown> | undefined,
  objects: IKnowledgeObjectDocument[]
) => {
  const header = `Knowledge Collection Report (${formatTitle(format)})`;
  const metaTitle = metadata?.title ? `\nTitle: ${metadata.title}` : '';
  const entries = objects
    .map((object) => `\n- ${object.title} [${object.objectType}] (${object.region})`)
    .join('');

  const relationships = objects
    .map((object) => {
      const citations = object.relationships?.citations || [];
      return `\n${object.title} citations: ${citations.join(', ') || 'None'}`;
    })
    .join('');

  const base = `${header}${metaTitle}\nItems:${entries}\n${relationships}`;

  switch (format) {
    case 'pdf':
      return { format, content: `${base}\nRendered as PDF placeholder.` };
    case 'html':
      return { format, content: `<html><body><h1>${header}</h1><p>${entries}</p></body></html>` };
    case 'markdown':
    default:
      return { format, content: `# ${header}${metaTitle}\n${entries}` };
  }
};
