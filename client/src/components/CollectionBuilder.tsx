import styled from '@emotion/styled';
import { motion } from 'framer-motion';
import { KnowledgeObject } from '../data/sampleKnowledgeObjects';

type Props = {
  collection: KnowledgeObject[];
  onRemove: (id: string) => void;
  onExport: (format: 'pdf' | 'html' | 'markdown') => void;
  exportNotice: string | null;
};

const Panel = styled(motion.aside)`
  background: rgba(15, 23, 42, 0.9);
  border-radius: 18px;
  border: 1px solid rgba(148, 163, 184, 0.18);
  padding: 1.25rem;
  display: grid;
  gap: 1rem;
`;

const List = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  gap: 0.75rem;
`;

const ListItem = styled.li`
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: rgba(30, 64, 175, 0.16);
  border-radius: 12px;
  padding: 0.75rem 1rem;
`;

const RemoveButton = styled.button`
  border: none;
  background: rgba(239, 68, 68, 0.9);
  color: #fff;
  border-radius: 999px;
  padding: 0.35rem 0.75rem;
  cursor: pointer;
`;

const ExportSection = styled.div`
  display: flex;
  gap: 0.75rem;
`;

const ExportButton = styled.button`
  background: rgba(52, 211, 153, 0.85);
  border: none;
  border-radius: 12px;
  padding: 0.5rem 0.9rem;
  font-weight: 600;
  cursor: pointer;
`;

const Notice = styled.p`
  margin: 0;
  font-size: 0.85rem;
  color: #bbf7d0;
`;

function CollectionBuilder({ collection, onRemove, onExport, exportNotice }: Props) {
  return (
    <Panel
      role="complementary"
      aria-label="Collection builder"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
    >
      <header>
        <h2>Collection Builder</h2>
        <p>Compose custom bundles for collaboration or export.</p>
      </header>
      <List>
        {collection.map((item) => (
          <ListItem key={item.id} role="listitem">
            <span>{item.title}</span>
            <RemoveButton type="button" onClick={() => onRemove(item.id)}>
              Remove
            </RemoveButton>
          </ListItem>
        ))}
        {collection.length === 0 && <p>No objects selected yet.</p>}
      </List>
      <ExportSection>
        <ExportButton type="button" onClick={() => onExport('pdf')}>
          Export collection
        </ExportButton>
        <ExportButton type="button" onClick={() => onExport('html')}>
          Export HTML
        </ExportButton>
        <ExportButton type="button" onClick={() => onExport('markdown')}>
          Export Markdown
        </ExportButton>
      </ExportSection>
      {exportNotice && <Notice>{exportNotice}</Notice>}
    </Panel>
  );
}

export default CollectionBuilder;
