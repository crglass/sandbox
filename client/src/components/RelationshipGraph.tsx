import { useMemo } from 'react';
import styled from '@emotion/styled';
import { ForceGraph2D, GraphData } from 'react-force-graph-2d';
import { KnowledgeObject } from '../data/sampleKnowledgeObjects';

type Props = {
  object: KnowledgeObject | null;
};

const Panel = styled.div`
  background: rgba(15, 23, 42, 0.9);
  border-radius: 18px;
  border: 1px solid rgba(148, 163, 184, 0.2);
  padding: 1.25rem;
  min-height: 320px;
`;

function RelationshipGraph({ object }: Props) {
  const data: GraphData = useMemo(() => {
    if (!object) {
      return { nodes: [], links: [] };
    }

    const nodes = [
      { id: object.doi, name: object.title, group: 0 },
      ...object.relationships.citations.map((citation) => ({ id: `citation-${citation}`, name: citation, group: 1 })),
      ...object.relationships.dependencies.map((dependency) => ({ id: `dependency-${dependency}`, name: dependency, group: 2 })),
      ...object.relationships.thematic.map((theme) => ({ id: `theme-${theme}`, name: theme, group: 3 }))
    ];

    const links = [
      ...object.relationships.citations.map((citation) => ({ source: object.doi, target: `citation-${citation}`, label: 'cites' })),
      ...object.relationships.dependencies.map((dependency) => ({ source: object.doi, target: `dependency-${dependency}`, label: 'depends' })),
      ...object.relationships.thematic.map((theme) => ({ source: object.doi, target: `theme-${theme}`, label: 'thematic' }))
    ];

    return { nodes, links };
  }, [object]);

  return (
    <Panel>
      <h2>Relationship Graph</h2>
      {!object && <p>Select an object to explore its network.</p>}
      {object && (
        <ForceGraph2D
          graphData={data}
          width={600}
          height={280}
          nodeAutoColorBy="group"
          nodeLabel={(node) => (node as { name: string }).name}
          linkDirectionalParticles={2}
          linkDirectionalParticleSpeed={0.004}
        />
      )}
      <div>
        <h3>Citations</h3>
        <p>{object?.relationships.citations.join(', ') || 'None'}</p>
        <h3>Dependencies</h3>
        <p>{object?.relationships.dependencies.join(', ') || 'None'}</p>
        <h3>Thematic</h3>
        <p>{object?.relationships.thematic.join(', ') || 'None'}</p>
      </div>
    </Panel>
  );
}

export default RelationshipGraph;
