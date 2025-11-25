import { injectable } from 'inversify';
import { IOKRRepository } from '../../core/interfaces/IRepositories';
import { Objective, KeyResult } from '../../core/entities/OKR';
import { prisma } from '../db/prisma';

@injectable()
export class AzureSqlOKRRepository implements IOKRRepository {
  async createObjective(objective: Objective): Promise<Objective> {
    const created = await prisma.objective.create({
      data: {
        id: objective.id,
        title: objective.title,
        description: objective.description,
        nodeId: objective.nodeId,
        parentObjectiveId: objective.parentObjectiveId,
        ownerId: objective.ownerId,
      },
    });
    return new Objective(created.id, created.title, created.description, created.nodeId, created.parentObjectiveId, created.ownerId || undefined);
  }

  async getObjectiveById(id: string): Promise<Objective | null> {
    const obj = await prisma.objective.findUnique({ where: { id } });
    if (!obj) return null;
    return new Objective(obj.id, obj.title, obj.description, obj.nodeId, obj.parentObjectiveId, obj.ownerId || undefined);
  }

  async getObjectivesByNodeId(nodeId: string): Promise<Objective[]> {
    const objs = await prisma.objective.findMany({ where: { nodeId } });
    return objs.map((o: { id: string; title: string; description: string; nodeId: string; parentObjectiveId: string | null; ownerId: string | null }) => new Objective(o.id, o.title, o.description, o.nodeId, o.parentObjectiveId, o.ownerId || undefined));
  }

  async createKeyResult(keyResult: KeyResult): Promise<KeyResult> {
    const created = await prisma.keyResult.create({
      data: {
        id: keyResult.id,
        title: keyResult.title,
        targetValue: keyResult.targetValue,
        currentValue: keyResult.currentValue,
        unit: keyResult.unit,
        objectiveId: keyResult.objectiveId,
        ownerId: keyResult.ownerId,
      },
    });
    return new KeyResult(created.id, created.title, created.objectiveId, created.ownerId, created.targetValue, created.currentValue, created.unit);
  }

  async getKeyResultsByObjectiveId(objectiveId: string): Promise<KeyResult[]> {
    const krs = await prisma.keyResult.findMany({ where: { objectiveId } });
    return krs.map((k: { id: string; title: string; objectiveId: string; ownerId: string; targetValue: number; currentValue: number; unit: string }) => new KeyResult(k.id, k.title, k.objectiveId, k.ownerId, k.targetValue, k.currentValue, k.unit));
  }

  async updateKeyResult(keyResult: KeyResult): Promise<KeyResult> {
    const updated = await prisma.keyResult.update({
      where: { id: keyResult.id },
      data: {
        title: keyResult.title,
        targetValue: keyResult.targetValue,
        currentValue: keyResult.currentValue,
        unit: keyResult.unit,
        ownerId: keyResult.ownerId,
      },
    });
    return new KeyResult(updated.id, updated.title, updated.objectiveId, updated.ownerId, updated.targetValue, updated.currentValue, updated.unit);
  }
}
