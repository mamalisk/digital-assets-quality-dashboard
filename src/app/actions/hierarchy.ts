'use server';

import { container } from '@/di/container';
import { TYPES } from '@/di/types';
import { IHierarchyRepository } from '@/core/interfaces/IRepositories';
import { HierarchyNode, HierarchyType } from '@/core/entities/HierarchyNode';
import { auth } from '@/auth';
import { UserRole } from '@/core/entities/User';

export async function createHierarchyNode(name: string, type: HierarchyType, parentId?: string) {
  const session = await auth();
  if (!session || session.user.role === UserRole.VIEWER) {
    throw new Error('Unauthorized');
  }

  const repo = container.get<IHierarchyRepository>(TYPES.IHierarchyRepository);
  
  // Basic validation
  if (type !== HierarchyType.PROGRAMME && !parentId) {
    throw new Error('Subproject and Squad must have a parent');
  }

  const newNode = new HierarchyNode(
    crypto.randomUUID(),
    name,
    type,
    parentId || null
  );

  return await repo.create(newNode);
}

export async function getHierarchy() {
  const repo = container.get<IHierarchyRepository>(TYPES.IHierarchyRepository);
  return await repo.findAll();
}

export async function getRootNodes() {
  const repo = container.get<IHierarchyRepository>(TYPES.IHierarchyRepository);
  return await repo.getRootNodes();
}

export async function getChildren(parentId: string) {
  const repo = container.get<IHierarchyRepository>(TYPES.IHierarchyRepository);
  return await repo.findByParentId(parentId);
}
