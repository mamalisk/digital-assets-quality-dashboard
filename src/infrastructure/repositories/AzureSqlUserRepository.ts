import { injectable } from 'inversify';
import { IUserRepository } from '../../core/interfaces/IRepositories';
import { User, UserRole } from '../../core/entities/User';
import { prisma } from '../db/prisma';

@injectable()
export class AzureSqlUserRepository implements IUserRepository {
  async findById(id: string): Promise<User | null> {
    const user = await prisma.user.findUnique({ where: { id } });
    if (!user) return null;
    return new User(user.id, user.email, user.name, user.role as UserRole, user.passwordHash || undefined);
  }

  async findByEmail(email: string): Promise<User | null> {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return null;
    return new User(user.id, user.email, user.name, user.role as UserRole, user.passwordHash || undefined);
  }

  async create(user: User): Promise<User> {
    const created = await prisma.user.create({
      data: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        passwordHash: user.passwordHash,
      },
    });
    return new User(created.id, created.email, created.name, created.role as UserRole, created.passwordHash || undefined);
  }

  async findAll(): Promise<User[]> {
    const users = await prisma.user.findMany();
    return users.map((u: { id: string; email: string; name: string; role: string; passwordHash: string | null }) => new User(u.id, u.email, u.name, u.role as UserRole, u.passwordHash || undefined));
  }
}
