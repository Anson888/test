import { NextResponse } from 'next/server';

const EXTERNAL_API_BASE = process.env.API_BASE_URL || process.env.NEXT_PUBLIC_API_BASE_URL || '';
const LOGIN_PATH = '/api/signin';

export async function POST(req: Request) {
    try {
        const { email, password } = await req.json();
        if (!email || !password) {
            return NextResponse.json({ error: 'Missing email or password' }, { status: 400 });
        }
        // Forward to external Node.js API
        const res = await fetch(`${EXTERNAL_API_BASE.replace(/\/$/, '')}${LOGIN_PATH}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password }),
        });
        const contentType = res.headers.get('content-type') || '';
        const isJson = contentType.includes('application/json');
        const body = isJson ? await res.json() : await res.text();
        if (!res.ok) {
            return NextResponse.json(typeof body === 'string' ? { error: body } : body, { status: res.status });
        }
        return NextResponse.json(body);
    } catch (err: any) {
        return NextResponse.json({ error: err.message || 'Login failed' }, { status: 500 });
    }
}