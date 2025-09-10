import { NextRequest, NextResponse } from 'next/server';

const EXTERNAL_API_BASE = process.env.API_BASE_URL || process.env.NEXT_PUBLIC_API_BASE_URL || '';
const GET_LEAGUE_PATH = '/api/getLeagues';

export async function GET(req: NextRequest) {
    try {
        const id = req.nextUrl.searchParams.get('orgId');
        console.log(id);
        const res = await fetch(`${EXTERNAL_API_BASE.replace(/\/$/, '')}${GET_LEAGUE_PATH}/${id}`, {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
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
        return NextResponse.json({ error: err.message || 'Fetch failed' }, { status: 500 });
    }
}