import { NextRequest, NextResponse } from 'next/server';

const EXTERNAL_API_BASE = process.env.API_BASE_URL || process.env.NEXT_PUBLIC_API_BASE_URL || '';
const UPDATE_PATH = '/api/updateOrganization';

export async function PATCH(req: NextRequest) {
    try {
        const data = await req.json();
        const id = req.nextUrl.searchParams.get('id');
        console.log(id);
        const res = await fetch(`${EXTERNAL_API_BASE.replace(/\/$/, '')}${UPDATE_PATH}/${id}`, {
            method: 'PATCH',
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

    }
    catch (err: any) {
        console.log(err.message);
        return NextResponse.json({ error: err.message || 'Update failed' }, { status: 500 });
    }
}