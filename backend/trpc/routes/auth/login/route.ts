import { publicProcedure } from '../../../create-context';
import { z } from 'zod';

interface User {
  id: string;
  email: string;
  password: string;
  name: string;
  hasActiveSubscription: boolean;
}

let USERS_CACHE: User[] | null = null;

function getUsers(): User[] {
  if (USERS_CACHE === null) {
    USERS_CACHE = [
      {
        id: '1',
        email: 'queenslife.online@gmail.com',
        password: '1234',
        name: 'Test User',
        hasActiveSubscription: true,
      },
    ];
  }
  return USERS_CACHE;
}

export function addUser(user: User): void {
  const users = getUsers();
  users.push(user);
}

export const loginProcedure = publicProcedure
  .input(
    z.object({
      email: z.string().email(),
      password: z.string().min(1),
    })
  )
  .mutation(async ({ input }) => {
    console.log('[Auth] Login attempt:', input.email);

    const users = getUsers();
    const user = users.find(
      (u) => u.email.toLowerCase() === input.email.toLowerCase() && u.password === input.password
    );

    if (!user) {
      console.log('[Auth] Login failed - user not found or wrong password');
      console.log('[Auth] Available users:', users.map(u => u.email));
      throw new Error('Invalid email or password');
    }

    console.log('[Auth] Login successful:', user.email);

    return {
      id: user.id,
      email: user.email,
      name: user.name,
      hasActiveSubscription: user.hasActiveSubscription,
    };
  });
