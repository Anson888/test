import { NextResponse } from 'next/server';

// Adjust this to match your external Node API endpoint
const EXTERNAL_API_BASE = process.env.API_BASE_URL || process.env.NEXT_PUBLIC_API_BASE_URL || '';
const REGISTER_PATH = '/api/register';

export async function POST(req: Request) {
    try {
        const data = await req.json();
        // Basic validation
        const required = ['email', 'firstName', 'lastName', 'phoneNumber', 'gender', 'dateOfBirth', 'address', 'password'];
        for (const field of required) {
            if (!data[field] || typeof data[field] !== 'string') {
                return NextResponse.json({ error: `Missing or invalid field: ${field}` }, { status: 400 });
            }
        }
        console.log('Forwarding registration request to external API:', EXTERNAL_API_BASE);
        // Forward to external API
        const res = await fetch(`${EXTERNAL_API_BASE.replace(/\/$/, '')}${REGISTER_PATH}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });

        const contentType = res.headers.get('content-type') || '';
        const isJson = contentType.includes('application/json');
        const body = isJson ? await res.json() : await res.text();

        if (!res.ok) {
            return NextResponse.json(typeof body === 'string' ? { error: body } : body, { status: res.status });
        }
        return NextResponse.json(body);
    } catch (err: any) {
        return NextResponse.json({ error: err.message || 'Registration failed' }, { status: 500 });
    }
}
