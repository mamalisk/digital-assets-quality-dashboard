export enum UserRole {
  ADMIN = 'ADMIN',
  PROGRAMME_LEAD = 'PROGRAMME_LEAD',
  SUBPROJECT_LEAD = 'SUBPROJECT_LEAD',
  SQUAD_LEAD = 'SQUAD_LEAD',
  VIEWER = 'VIEWER',
}

export class User {
  constructor(
    public id: string,
    public email: string,
    public name: string,
    public role: UserRole,
    public passwordHash?: string // Optional, might not be needed if using external provider later, but good for now
  ) {}
}
