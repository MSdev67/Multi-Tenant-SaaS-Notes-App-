// types/index.ts
import { DefaultSession } from 'next-auth';

declare module 'next-auth' {
  interface Session {
    user: {
      id: string;
      role: string;
      tenantId: number;
      tenantSlug: string;
      tenantPlan: string;
    } & DefaultSession['user'];
  }
  
  interface User {
    role: string;
    tenantId: number;
    tenantSlug: string;
    tenantPlan: string;
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    role: string;
    tenantId: number;
    tenantSlug: string;
    tenantPlan: string;
  }
}