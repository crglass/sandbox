import { Request, Response } from 'express';
import KnowledgeObject, { IKnowledgeObjectDocument } from '../models/KnowledgeObject';
import { indexKnowledgeObject } from '../services/searchService';
import { generateCollectionReport } from '../services/exportService';

const buildFilters = (query: Request['query']) => {
  const filters: Record<string, unknown> = {};
  if (query.region) filters.region = query.region;
  if (query.objectType) filters.objectType = query.objectType;
  if (query.topic) filters.topics = query.topic;
  if (query.startDate || query.endDate) {
    const createdAtFilter: { $gte?: Date; $lte?: Date } = {};
    if (query.startDate) createdAtFilter.$gte = new Date(query.startDate as string);
    if (query.endDate) createdAtFilter.$lte = new Date(query.endDate as string);
    filters.createdAt = createdAtFilter;
  }
  return filters;
};

export const createKnowledgeObject = async (req: Request, res: Response) => {
  const {
    title,
    objectType,
    region,
    topics = [],
    doi,
    ark,
    metadata,
    payload,
    serviceSpec,
    deploymentConfig,
    relationships
  } = req.body;

  if (!metadata || !metadata['@context'] || !metadata['@type']) {
    return res.status(400).json({ message: 'Metadata must include JSON-LD @context and @type' });
  }

  const version = {
    versionNumber: 1,
    metadata,
    payload,
    createdAt: new Date()
  };

  const knowledgeObject = await KnowledgeObject.create({
    title,
    objectType,
    region,
    topics,
    doi,
    ark,
    metadata,
    payload,
    serviceSpec,
    deploymentConfig,
    versions: [version],
    currentVersion: 1,
    relationships: relationships || { citations: [], dependencies: [], thematic: [] }
  });

  await indexKnowledgeObject(knowledgeObject.id, {
    title,
    objectType,
    region,
    topics,
    doi: doi || ark,
    metadata
  });

  res.status(201).json(knowledgeObject);
};

export const listKnowledgeObjects = async (req: Request, res: Response) => {
  const filters = buildFilters(req.query);
  const page = Number(req.query.page || 1);
  const pageSize = Number(req.query.pageSize || 10);

  const [results, total] = await Promise.all([
    KnowledgeObject.find(filters)
      .sort({ updatedAt: -1 })
      .skip((page - 1) * pageSize)
      .limit(pageSize),
    KnowledgeObject.countDocuments(filters)
  ]);

  res.json({ results, total, page, pageSize });
};

export const getKnowledgeObject = async (req: Request, res: Response) => {
  const object = await KnowledgeObject.findById(req.params.id);
  if (!object) {
    return res.status(404).json({ message: 'Knowledge object not found' });
  }
  res.json(object);
};

export const createVersion = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { metadata, payload, relationships } = req.body;

  const object = (await KnowledgeObject.findById(id)) as IKnowledgeObjectDocument | null;
  if (!object) {
    return res.status(404).json({ message: 'Knowledge object not found' });
  }

  const nextVersion = object.currentVersion + 1;
  object.versions.push({
    versionNumber: nextVersion,
    metadata: { ...object.metadata, ...metadata },
    payload: { ...object.payload, ...payload },
    createdAt: new Date()
  });

  object.metadata = { ...object.metadata, ...metadata };
  object.payload = { ...object.payload, ...payload };
  object.currentVersion = nextVersion;
  object.relationships = {
    citations: relationships?.citations || object.relationships.citations,
    dependencies: relationships?.dependencies || object.relationships.dependencies,
    thematic: relationships?.thematic || object.relationships.thematic
  };

  await object.save();
  await indexKnowledgeObject(object.id, {
    title: object.title,
    objectType: object.objectType,
    region: object.region,
    topics: object.topics,
    doi: object.doi || object.ark,
    metadata: object.metadata
  });

  res.status(201).json(object);
};

export const exportCollection = async (req: Request, res: Response) => {
  const { objectIds = [], format = 'pdf', metadata } = req.body;
  const objects = (await KnowledgeObject.find({ _id: { $in: objectIds } })) as unknown as IKnowledgeObjectDocument[];
  const report = generateCollectionReport(format, metadata, objects);
  res.json(report);
};

export const getRelationships = async (req: Request, res: Response) => {
  const object = (await KnowledgeObject.findById(req.params.id)) as IKnowledgeObjectDocument | null;
  if (!object) {
    return res.status(404).json({ message: 'Knowledge object not found' });
  }
  res.json({
    id: object.id,
    title: object.title,
    relationships: object.relationships
  });
};
