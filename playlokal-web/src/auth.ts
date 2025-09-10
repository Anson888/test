import * as argon2 from 'argon2';
import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import GitHub from 'next-auth/providers/github';

const baseUrl = process.env.NEXTAUTH_URL || 'http://localhost:3000';

export const { handlers, signIn, signOut, auth } = NextAuth({
    providers: [GitHub,
        Credentials({
            name: 'Credentials',
            credentials: {
                email: { label: 'Email', type: 'email', placeholder: 'example@example.com' },
                password: { label: 'Password', type: 'password', placeholder: '*****' },
            },
            authorize: async (credentials) => {
                let user = null;

                // logic to salt and hash password
                if (!credentials || typeof credentials.password !== 'string' || typeof credentials.email !== 'string') {
                    throw new Error('Invalid credentials.');
                }
                const pwHash = await argon2.hash(credentials.password);
                console.log('Hashed Password:', pwHash);

                const res = await fetch(`${baseUrl}/api/signIn`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email: credentials.email, password: credentials.password }),
                });
                if (!res.ok) {
                    return null;
                }
                const data = await res.json();
                user = data.user;
                console.log('User from API:', user);
                if (!user) {
                    throw new Error('Invalid credentials.');
                }
                return {
                    id: user.id,
                    email: user.email,
                    name: user.firstName && user.lastName ? `${user.firstName} ${user.lastName}` : user.email,
                    firstName: user.firstName,
                    lastName: user.lastName,
                    roles: user.roles,
                    organizations: user.organizations,
                };
            },
        })
    ],
    callbacks: {
        async jwt({ token, user }) {
            // On login, merge custom fields into token
            if (user) {
                token.id = user.id;
                token.email = user.email;
                token.firstName = user.firstName;
                token.lastName = user.lastName;
                token.roles = user.roles;
                token.organizations = user.organizations;
            }
            return token;
        },
        async session({ session, token }) {
            // Merge custom fields into session.user
            if (session.user) {
                session.user.id = token.id as string;
                session.user.email = token.email as string;
                session.user.firstName = token.firstName as string;
                session.user.lastName = token.lastName as string;
                session.user.roles = token.roles as any;
                session.user.organizations = token.organizations as any;
            }
            return session;
        },
        async redirect({ url, baseUrl }) {
            return baseUrl + '/dashboard';
        },
    },
})