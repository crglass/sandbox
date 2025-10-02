import { useMemo, useState } from 'react';
import styled from '@emotion/styled';
import { useQuery } from '@tanstack/react-query';
import { AnimatePresence, motion } from 'framer-motion';
import FacetedSearch from '../components/FacetedSearch';
import KnowledgeCard from '../components/KnowledgeCard';
import CollectionBuilder from '../components/CollectionBuilder';
import RelationshipGraph from '../components/RelationshipGraph';
import { KnowledgeObject, knowledgeObjects } from '../data/sampleKnowledgeObjects';

const Layout = styled.div`
  display: grid;
  grid-template-columns: 3fr 2fr;
  gap: 2rem;
  align-items: flex-start;
  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`;

const Results = styled(motion.section)`
  display: grid;
  gap: 1.25rem;
`;

function KnowledgeExplorer() {
  const [filters, setFilters] = useState({ region: '', objectType: '' as KnowledgeObject['objectType'] | '', topic: '' });
  const [selectedObject, setSelectedObject] = useState<KnowledgeObject | null>(null);
  const [collection, setCollection] = useState<KnowledgeObject[]>([]);
  const [exportNotice, setExportNotice] = useState<string | null>(null);

  const { data: objects = [] } = useQuery({
    queryKey: ['knowledge-objects'],
    queryFn: async () => {
      return knowledgeObjects;
    },
    staleTime: Infinity
  });

  const filtered = useMemo(() => {
    return objects.filter((object) => {
      if (filters.region && object.region !== filters.region) return false;
      if (filters.objectType && object.objectType !== filters.objectType) return false;
      if (filters.topic && !object.topics.includes(filters.topic)) return false;
      return true;
    });
  }, [objects, filters]);

  const regions = useMemo(() => Array.from(new Set(objects.map((object) => object.region))), [objects]);
  const types = useMemo(() => Array.from(new Set(objects.map((object) => object.objectType))), [objects]);
  const topics = useMemo(() => Array.from(new Set(objects.flatMap((object) => object.topics))), [objects]);

  const addToCollection = (object: KnowledgeObject) => {
    setCollection((prev) => (prev.find((item) => item.id === object.id) ? prev : [...prev, object]));
  };

  const removeFromCollection = (id: string) => {
    setCollection((prev) => prev.filter((item) => item.id !== id));
  };

  const handleExport = (format: 'pdf' | 'html' | 'markdown') => {
    setExportNotice(`Report generated in ${format.toUpperCase()} format.`);
    setTimeout(() => setExportNotice(null), 3000);
  };

  return (
    <Layout>
      <div>
        <motion.header initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h1>Knowledge Explorer</h1>
          <p>Discover, version, and compose FAIR-aligned knowledge assets for international higher education.</p>
        </motion.header>
        <FacetedSearch
          regions={regions}
          types={types as KnowledgeObject['objectType'][]}
          topics={topics}
          filters={filters}
          onChange={setFilters}
        />
        <Results initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
          <AnimatePresence>
            {filtered.map((object) => (
              <KnowledgeCard
                key={object.id}
                object={object}
                onAddToCollection={addToCollection}
                onViewRelationships={setSelectedObject}
              />
            ))}
          </AnimatePresence>
        </Results>
      </div>
      <div>
        <RelationshipGraph object={selectedObject} />
        <CollectionBuilder
          collection={collection}
          onRemove={removeFromCollection}
          onExport={handleExport}
          exportNotice={exportNotice}
        />
      </div>
    </Layout>
  );
}

export default KnowledgeExplorer;
