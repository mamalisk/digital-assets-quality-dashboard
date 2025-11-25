import { User } from '../entities/User';
import { HierarchyNode } from '../entities/HierarchyNode';
import { Objective, KeyResult } from '../entities/OKR';

export interface IUserRepository {
  findById(id: string): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  create(user: User): Promise<User>;
  findAll(): Promise<User[]>;
}

export interface IHierarchyRepository {
  findById(id: string): Promise<HierarchyNode | null>;
  findAll(): Promise<HierarchyNode[]>;
  create(node: HierarchyNode): Promise<HierarchyNode>;
  findByParentId(parentId: string): Promise<HierarchyNode[]>;
  getRootNodes(): Promise<HierarchyNode[]>;
}

export interface IOKRRepository {
  // Objectives
  createObjective(objective: Objective): Promise<Objective>;
  getObjectiveById(id: string): Promise<Objective | null>;
  getObjectivesByNodeId(nodeId: string): Promise<Objective[]>;
  
  // Key Results
  createKeyResult(keyResult: KeyResult): Promise<KeyResult>;
  getKeyResultsByObjectiveId(objectiveId: string): Promise<KeyResult[]>;
  updateKeyResult(keyResult: KeyResult): Promise<KeyResult>;
}
