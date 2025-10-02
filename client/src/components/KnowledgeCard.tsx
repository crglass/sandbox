import styled from '@emotion/styled';
import { motion } from 'framer-motion';
import { KnowledgeObject } from '../data/sampleKnowledgeObjects';

type Props = {
  object: KnowledgeObject;
  onAddToCollection: (object: KnowledgeObject) => void;
  onViewRelationships: (object: KnowledgeObject) => void;
};

const Card = styled(motion.article)`
  background: rgba(30, 41, 59, 0.85);
  border-radius: 18px;
  padding: 1.5rem;
  border: 1px solid rgba(148, 163, 184, 0.1);
  display: grid;
  gap: 1rem;
`;

const Title = styled.h3`
  font-size: 1.25rem;
  margin: 0;
  color: #f8fafc;
`;

const Meta = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  font-size: 0.85rem;
  color: #cbd5f5;
`;

const Badge = styled.span`
  background: rgba(59, 130, 246, 0.15);
  border: 1px solid rgba(59, 130, 246, 0.4);
  padding: 0.25rem 0.6rem;
  border-radius: 999px;
`;

const Actions = styled.div`
  display: flex;
  gap: 0.75rem;
`;

const Button = styled.button`
  background: linear-gradient(135deg, rgba(96, 165, 250, 0.8), rgba(59, 130, 246, 0.8));
  border: none;
  border-radius: 12px;
  padding: 0.6rem 1rem;
  color: #0f172a;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.2s ease;
  &:hover {
    transform: translateY(-2px);
  }
`;

function KnowledgeCard({ object, onAddToCollection, onViewRelationships }: Props) {
  return (
    <Card layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
      <div>
        <Title>{object.title}</Title>
        <Meta>
          <Badge>{object.objectType.replace('-', ' ')}</Badge>
          <Badge>{object.region}</Badge>
          {object.topics.map((topic) => (
            <Badge key={topic}>{topic}</Badge>
          ))}
        </Meta>
      </div>
      <p>{object.payload.summary || object.payload.narrative || 'No summary available.'}</p>
      <Actions>
        <Button type="button" onClick={() => onAddToCollection(object)}>
          Add to collection
        </Button>
        <Button type="button" onClick={() => onViewRelationships(object)}>
          View relationships
        </Button>
      </Actions>
    </Card>
  );
}

export default KnowledgeCard;
