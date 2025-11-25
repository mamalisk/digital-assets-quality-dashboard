import 'reflect-metadata';
import { Container } from 'inversify';
import { TYPES } from './types';
import { IUserRepository, IHierarchyRepository, IOKRRepository } from '../core/interfaces/IRepositories';
import { InMemoryUserRepository } from '../infrastructure/repositories/InMemoryUserRepository';
import { InMemoryHierarchyRepository } from '../infrastructure/repositories/InMemoryHierarchyRepository';
import { InMemoryOKRRepository } from '../infrastructure/repositories/InMemoryOKRRepository';

import { AzureSqlUserRepository } from '../infrastructure/repositories/AzureSqlUserRepository';
import { AzureSqlHierarchyRepository } from '../infrastructure/repositories/AzureSqlHierarchyRepository';
import { AzureSqlOKRRepository } from '../infrastructure/repositories/AzureSqlOKRRepository';

const container = new Container();

const useMockDb = process.env.USE_MOCK_DB === 'true';

if (useMockDb) {
  container.bind<IUserRepository>(TYPES.IUserRepository).to(InMemoryUserRepository).inSingletonScope();
  container.bind<IHierarchyRepository>(TYPES.IHierarchyRepository).to(InMemoryHierarchyRepository).inSingletonScope();
  container.bind<IOKRRepository>(TYPES.IOKRRepository).to(InMemoryOKRRepository).inSingletonScope();
} else {
  container.bind<IUserRepository>(TYPES.IUserRepository).to(AzureSqlUserRepository).inSingletonScope();
  container.bind<IHierarchyRepository>(TYPES.IHierarchyRepository).to(AzureSqlHierarchyRepository).inSingletonScope();
  container.bind<IOKRRepository>(TYPES.IOKRRepository).to(AzureSqlOKRRepository).inSingletonScope();
}

export { container };
