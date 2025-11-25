export enum HierarchyType {
  PROGRAMME = 'PROGRAMME',
  SUBPROJECT = 'SUBPROJECT',
  SQUAD = 'SQUAD',
}

export class HierarchyNode {
  constructor(
    public id: string,
    public name: string,
    public type: HierarchyType,
    public parentId?: string | null
  ) {}
}
