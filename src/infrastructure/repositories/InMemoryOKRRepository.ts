import { injectable } from 'inversify';
import { IOKRRepository } from '../../core/interfaces/IRepositories';
import { Objective, KeyResult } from '../../core/entities/OKR';

@injectable()
export class InMemoryOKRRepository implements IOKRRepository {
  private objectives: Map<string, Objective> = new Map();
  private keyResults: Map<string, KeyResult> = new Map();

  async createObjective(objective: Objective): Promise<Objective> {
    this.objectives.set(objective.id, objective);
    return objective;
  }

  async getObjectiveById(id: string): Promise<Objective | null> {
    return this.objectives.get(id) || null;
  }

  async getObjectivesByNodeId(nodeId: string): Promise<Objective[]> {
    return Array.from(this.objectives.values()).filter(o => o.nodeId === nodeId);
  }

  async createKeyResult(keyResult: KeyResult): Promise<KeyResult> {
    this.keyResults.set(keyResult.id, keyResult);
    return keyResult;
  }

  async getKeyResultsByObjectiveId(objectiveId: string): Promise<KeyResult[]> {
    return Array.from(this.keyResults.values()).filter(kr => kr.objectiveId === objectiveId);
  }

  async updateKeyResult(keyResult: KeyResult): Promise<KeyResult> {
    this.keyResults.set(keyResult.id, keyResult);
    return keyResult;
  }
}
