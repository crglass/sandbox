import styled from '@emotion/styled';
import { motion } from 'framer-motion';
import { KnowledgeObjectType } from '../data/sampleKnowledgeObjects';

type Props = {
  regions: string[];
  types: KnowledgeObjectType[];
  topics: string[];
  filters: { region: string; objectType: KnowledgeObjectType | ''; topic: string };
  onChange: (filters: Props['filters']) => void;
};

const Wrapper = styled(motion.section)`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 1rem;
  margin-bottom: 1.5rem;
`;

const Control = styled.label`
  display: flex;
  flex-direction: column;
  font-size: 0.85rem;
  gap: 0.5rem;
  color: #cbd5f5;
`;

const Select = styled.select`
  background: rgba(30, 64, 175, 0.3);
  border: 1px solid rgba(96, 165, 250, 0.4);
  border-radius: 12px;
  color: #f8fafc;
  padding: 0.65rem 0.85rem;
  transition: border 0.2s ease;
  &:focus {
    outline: none;
    border-color: rgba(96, 165, 250, 0.9);
  }
`;

function FacetedSearch({ regions, types, topics, filters, onChange }: Props) {
  const handleChange = (key: keyof Props['filters']) => (event: React.ChangeEvent<HTMLSelectElement>) => {
    onChange({ ...filters, [key]: event.target.value });
  };

  return (
    <Wrapper initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
      <Control>
        Region
        <Select aria-label="Region" value={filters.region} onChange={handleChange('region')}>
          <option value="">All Regions</option>
          {regions.map((region) => (
            <option key={region} value={region}>
              {region}
            </option>
          ))}
        </Select>
      </Control>
      <Control>
        Format
        <Select aria-label="Format" value={filters.objectType} onChange={handleChange('objectType')}>
          <option value="">All Formats</option>
          {types.map((type) => (
            <option key={type} value={type}>
              {type.replace('-', ' ')}
            </option>
          ))}
        </Select>
      </Control>
      <Control>
        Topic
        <Select aria-label="Topic" value={filters.topic} onChange={handleChange('topic')}>
          <option value="">All Topics</option>
          {topics.map((topic) => (
            <option key={topic} value={topic}>
              {topic}
            </option>
          ))}
        </Select>
      </Control>
    </Wrapper>
  );
}

export default FacetedSearch;
