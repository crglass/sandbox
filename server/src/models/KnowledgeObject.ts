import mongoose, { Schema, Document } from 'mongoose';

type Relationship = {
  citations: string[];
  dependencies: string[];
  thematic: string[];
};

type Version = {
  versionNumber: number;
  metadata: Record<string, unknown>;
  payload: Record<string, unknown>;
  createdAt: Date;
};

export interface IKnowledgeObject {
  title: string;
  objectType: string;
  region: string;
  topics: string[];
  doi?: string;
  ark?: string;
  metadata: Record<string, unknown>;
  payload: Record<string, unknown>;
  serviceSpec: Record<string, unknown>;
  deploymentConfig: Record<string, unknown>;
  versions: Version[];
  currentVersion: number;
  relationships: Relationship;
  collectionTags: string[];
}

export interface IKnowledgeObjectDocument extends IKnowledgeObject, Document {}

const RelationshipSchema = new Schema<Relationship>({
  citations: { type: [String], default: [] },
  dependencies: { type: [String], default: [] },
  thematic: { type: [String], default: [] }
});

const VersionSchema = new Schema<Version>({
  versionNumber: { type: Number, required: true },
  metadata: { type: Schema.Types.Mixed, required: true },
  payload: { type: Schema.Types.Mixed, required: true },
  createdAt: { type: Date, default: Date.now }
});

const KnowledgeObjectSchema = new Schema<IKnowledgeObjectDocument>({
  title: { type: String, required: true },
  objectType: {
    type: String,
    required: true,
    enum: ['policy-brief', 'data-visualization', 'research-summary', 'case-study', 'analytical-framework']
  },
  region: { type: String, required: true },
  topics: { type: [String], default: [] },
  doi: { type: String },
  ark: { type: String },
  metadata: { type: Schema.Types.Mixed, required: true },
  payload: { type: Schema.Types.Mixed, required: true },
  serviceSpec: { type: Schema.Types.Mixed, required: true },
  deploymentConfig: { type: Schema.Types.Mixed, required: true },
  versions: { type: [VersionSchema], default: [] },
  currentVersion: { type: Number, default: 1 },
  relationships: { type: RelationshipSchema, default: () => ({}) },
  collectionTags: { type: [String], default: [] }
}, { timestamps: true });

KnowledgeObjectSchema.index({ title: 'text', region: 1, objectType: 1 });

export default mongoose.model<IKnowledgeObjectDocument>('KnowledgeObject', KnowledgeObjectSchema);
