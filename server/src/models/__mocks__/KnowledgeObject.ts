import { IKnowledgeObjectDocument } from '../KnowledgeObject';

type Filters = Record<string, unknown>;

let counter = 1;
const store: (IKnowledgeObjectDocument & {
  _id: string;
  id: string;
  createdAt: Date;
  updatedAt: Date;
  save: () => Promise<IKnowledgeObjectDocument>;
})[] = [];

const matches = (doc: IKnowledgeObjectDocument, filters: Filters) => {
  return Object.entries(filters).every(([key, value]) => {
    if (key === 'createdAt' && typeof value === 'object' && value !== null) {
      const range = value as { $gte?: Date; $lte?: Date };
      const createdAt = new Date((doc as any).createdAt || new Date());
      if (range.$gte && createdAt < range.$gte) return false;
      if (range.$lte && createdAt > range.$lte) return false;
      return true;
    }
    if (key === 'topics' && typeof value === 'string') {
      return doc.topics.includes(value);
    }
    if (typeof value === 'object' && value !== null && '$in' in (value as Record<string, unknown>)) {
      const list = (value as { $in: unknown[] }).$in;
      return Array.isArray(list) ? list.includes((doc as any)[key]) : false;
    }
    return (doc as any)[key] === value || value === undefined;
  });
};

const chain = (results: IKnowledgeObjectDocument[]) => ({
  sort() {
    return chain(results);
  },
  skip() {
    return chain(results);
  },
  limit() {
    return Promise.resolve(results);
  },
  then<TResult1 = IKnowledgeObjectDocument[], TResult2 = never>(
    onfulfilled?: ((value: IKnowledgeObjectDocument[]) => TResult1 | PromiseLike<TResult1>) | undefined | null,
    onrejected?: ((reason: unknown) => TResult2 | PromiseLike<TResult2>) | undefined | null
  ) {
    return Promise.resolve(results).then(onfulfilled, onrejected);
  }
});

const create = async (data: any) => {
  const doc = {
    ...data,
    _id: `${counter++}`,
    id: `${counter - 1}`,
    createdAt: new Date(),
    updatedAt: new Date(),
    save: async function () {
      (this as any).updatedAt = new Date();
      return this;
    }
  } as IKnowledgeObjectDocument & {
    _id: string;
    id: string;
    createdAt: Date;
    updatedAt: Date;
    save: () => Promise<IKnowledgeObjectDocument>;
  };
  store.push(doc);
  return doc;
};

const find = (filters: Filters) => {
  const results = store.filter((doc) => matches(doc, filters));
  return chain(results as unknown as IKnowledgeObjectDocument[]);
};

const countDocuments = async (filters: Filters) => {
  return store.filter((doc) => matches(doc, filters)).length;
};

const findById = async (id: string) => {
  return (store.find((doc) => doc._id === id) as unknown as IKnowledgeObjectDocument) || null;
};

const KnowledgeObjectMock = {
  create,
  find,
  countDocuments,
  findById
};

export default KnowledgeObjectMock;
