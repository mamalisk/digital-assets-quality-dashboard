import { injectable } from 'inversify';
import { IHierarchyRepository } from '../../core/interfaces/IRepositories';
import { HierarchyNode } from '../../core/entities/HierarchyNode';

@injectable()
export class InMemoryHierarchyRepository implements IHierarchyRepository {
  private nodes: Map<string, HierarchyNode> = new Map();

  async findById(id: string): Promise<HierarchyNode | null> {
    return this.nodes.get(id) || null;
  }

  async findAll(): Promise<HierarchyNode[]> {
    return Array.from(this.nodes.values());
  }

  async create(node: HierarchyNode): Promise<HierarchyNode> {
    this.nodes.set(node.id, node);
    return node;
  }

  async findByParentId(parentId: string): Promise<HierarchyNode[]> {
    return Array.from(this.nodes.values()).filter(n => n.parentId === parentId);
  }

  async getRootNodes(): Promise<HierarchyNode[]> {
    return Array.from(this.nodes.values()).filter(n => !n.parentId);
  }
}
