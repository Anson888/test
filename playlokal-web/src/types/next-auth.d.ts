import NextAuth from 'next-auth';

declare module 'next-auth' {
    interface User {
        id: string;
        email: string;
        firstName?: string;
        lastName?: string;
        roles?: string[];
    }
    interface Session {
        user: User;
    }
}