import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { container } from './di/container';
import { TYPES } from './di/types';
import { IUserRepository } from './core/interfaces/IRepositories';
import { UserRole } from './core/entities/User';

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        email: {},
        password: {},
      },
      authorize: async (credentials) => {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        const email = credentials.email as string;
        const password = credentials.password as string;

        // DI Container resolution
        const userRepo = container.get<IUserRepository>(TYPES.IUserRepository);
        let user = await userRepo.findByEmail(email);

        // Seeding logic for Admin via Env Vars (Simple implementation)
        if (!user && email === process.env.ADMIN_EMAIL) {
           if (password === process.env.ADMIN_PASSWORD) {
             // Create the admin user on the fly if it matches env vars
             user = await userRepo.create({
               id: 'admin-seed',
               email: email,
               name: 'Admin User',
               role: UserRole.ADMIN,
               passwordHash: password // In real app, hash this
             });
           }
        }

        if (!user) {
          return null;
        }

        // In a real app, verify password hash. 
        // For now, we assume simple comparison or that the repo handles it.
        // Since we are storing passwordHash, we should compare.
        // For the mock/seed, we just check equality.
        if (user.passwordHash !== password) {
            return null;
        }

        return {
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role,
        };
      },
    }),
  ],
  callbacks: {
      async jwt({ token, user }) {
          if (user) {
              token.role = (user as any).role;
              token.id = user.id;
          }
          return token;
      },
      async session({ session, token }) {
          if (session.user) {
              (session.user as any).role = token.role;
              (session.user as any).id = token.id;
          }
          return session;
      }
  },
  pages: {
      signIn: '/auth/signin',
  }
});
