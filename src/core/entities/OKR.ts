export class Objective {
  constructor(
    public id: string,
    public title: string,
    public description: string,
    public nodeId: string, // Links to HierarchyNode
    public parentObjectiveId?: string | null, // For linking/trickle down
    public ownerId?: string // User ID of the owner
  ) {}
}

export class KeyResult {
  constructor(
    public id: string,
    public title: string,
    public objectiveId: string,
    public ownerId: string,
    public targetValue: number,
    public currentValue: number,
    public unit: string = '%'
  ) {}
}
