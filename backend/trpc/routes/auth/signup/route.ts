import { publicProcedure } from '../../../create-context';
import { z } from 'zod';
import { addUser } from '../login/route';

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

export const signupProcedure = publicProcedure
  .input(
    z.object({
      email: z.string().email(),
      password: z.string().min(4),
      name: z.string().optional(),
    })
  )
  .mutation(async ({ input }) => {
    console.log('[Auth] Signup attempt:', input.email);

    const users = getUsers();
    const existingUser = users.find((u) => u.email.toLowerCase() === input.email.toLowerCase());

    if (existingUser) {
      console.log('[Auth] Signup failed - user already exists');
      throw new Error('User with this email already exists');
    }

    const newUser = {
      id: String(Date.now()),
      email: input.email,
      password: input.password,
      name: input.name || 'User',
      hasActiveSubscription: false,
    };

    addUser(newUser);

    console.log('[Auth] Signup successful:', newUser.email);

    return {
      id: newUser.id,
      email: newUser.email,
      name: newUser.name,
      hasActiveSubscription: newUser.hasActiveSubscription,
    };
  });
