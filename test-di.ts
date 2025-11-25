import 'reflect-metadata';
import { container } from './src/di/container';
import { TYPES } from './src/di/types';
import { IUserRepository } from './src/core/interfaces/IRepositories';
import { User, UserRole } from './src/core/entities/User';

async function testDI() {
  console.log('Testing DI Container...');
  
  const userRepo = container.get<IUserRepository>(TYPES.IUserRepository);
  
  const newUser = new User('1', 'test@example.com', 'Test User', UserRole.ADMIN);
  await userRepo.create(newUser);
  
  const fetchedUser = await userRepo.findById('1');
  
  if (fetchedUser && fetchedUser.email === 'test@example.com') {
    console.log('✅ DI and InMemory Repository working correctly!');
  } else {
    console.error('❌ DI or Repository failed.');
  }
}

testDI().catch(console.error);
