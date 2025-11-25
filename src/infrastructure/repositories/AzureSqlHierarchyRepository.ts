import { injectable } from 'inversify';
import { IHierarchyRepository } from '../../core/interfaces/IRepositories';
import { HierarchyNode, HierarchyType } from '../../core/entities/HierarchyNode';
import { prisma } from '../db/prisma';

@injectable()
export class AzureSqlHierarchyRepository implements IHierarchyRepository {
  async findById(id: string): Promise<HierarchyNode | null> {
    const node = await prisma.hierarchyNode.findUnique({ where: { id } });
    if (!node) return null;
    return new HierarchyNode(node.id, node.name, node.type as HierarchyType, node.parentId);
  }

  async findAll(): Promise<HierarchyNode[]> {
    const nodes = await prisma.hierarchyNode.findMany();
    return nodes.map((n: { id: string; name: string; type: string; parentId: string | null }) => new HierarchyNode(n.id, n.name, n.type as HierarchyType, n.parentId));
  }

  async create(node: HierarchyNode): Promise<HierarchyNode> {
    const created = await prisma.hierarchyNode.create({
      data: {
        id: node.id,
        name: node.name,
        type: node.type,
        parentId: node.parentId,
      },
    });
    return new HierarchyNode(created.id, created.name, created.type as HierarchyType, created.parentId);
  }

  async findByParentId(parentId: string): Promise<HierarchyNode[]> {
    const nodes = await prisma.hierarchyNode.findMany({ where: { parentId } });
    return nodes.map((n: { id: string; name: string; type: string; parentId: string | null }) => new HierarchyNode(n.id, n.name, n.type as HierarchyType, n.parentId));
  }

  async getRootNodes(): Promise<HierarchyNode[]> {
    const nodes = await prisma.hierarchyNode.findMany({ where: { parentId: null } });
    return nodes.map((n: { id: string; name: string; type: string; parentId: string | null }) => new HierarchyNode(n.id, n.name, n.type as HierarchyType, n.parentId));
  }
}
