import NextAuth from 'next-auth';
import { Organization } from './types';

declare module 'next-auth' {
    interface User {
        id: string;
        email: string;
        firstName?: string;
        lastName?: string;
        roles?: string[];
        organizations?: OrganizationFromApi[];
    }
    interface Session {
        user: User;
    }

    interface OrganizationFromApi {
        OrganizationId: number;
        UserId: string;
        Organizations: Organization;
    }
}