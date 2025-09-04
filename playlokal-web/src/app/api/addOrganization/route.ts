import { NextRequest, NextResponse } from 'next/server';

const EXTERNAL_API_BASE = process.env.API_BASE_URL || process.env.NEXT_PUBLIC_API_BASE_URL || '';
const ADD_ORG_PATH = '/api/addOrganization';
export async function POST(req: NextRequest) {
    try {
        const data = await req.json();
        const res = await fetch(`${EXTERNAL_API_BASE.replace(/\/$/, '')}${ADD_ORG_PATH}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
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
        return NextResponse.json({ error: err.message || 'Add organization failed' }, { status: 500 });
    }
}
