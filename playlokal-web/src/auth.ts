import * as argon2 from 'argon2';
import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import GitHub from 'next-auth/providers/github';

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

                // logic to verify if the user exists
                // user = await getUserFromDb(credentials.email, pwHash)
                user = { id: credentials.email, email: credentials.email as string, name: 'test', role: 'team_manager' };

                if (!user) {
                    // No user found, so this is their first attempt to login
                    // Optionally, this is also the place you could do a user registration
                    throw new Error('Invalid credentials.');
                }

                // return user object with their profile data
                return user;
            },
        })
    ],
    callbacks: {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        async redirect({ url, baseUrl }) {
            return baseUrl; // always send to home page
        },
    },
})