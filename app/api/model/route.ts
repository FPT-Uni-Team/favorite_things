import { NextRequest, NextResponse } from 'next/server';

/**
 * Proxy to Poly Pizza search API (free CC0 3D models).
 * Returns the first matching GLB download URL for a given search term.
 * GET /api/model?name=lipstick
 */
export async function GET(req: NextRequest) {
    const name = req.nextUrl.searchParams.get('name') ?? '';
    if (!name) return NextResponse.json({ url: null });

    try {
        const res = await fetch(
            `https://api.poly.pizza/v1/search?Term=${encodeURIComponent(name)}&Format=glb&Limit=4`,
            { headers: { 'Accept': 'application/json' }, next: { revalidate: 3600 } }
        );

        if (!res.ok) return NextResponse.json({ url: null });

        const data = await res.json();

        // Poly Pizza response: { results: [{ Download: "...", Title: "..." }] }
        const results: Array<{ Download?: string; download?: string }> =
            data?.results ?? data?.models ?? [];

        const first = results[0];
        const url = first?.Download ?? first?.download ?? null;

        return NextResponse.json({ url });
    } catch (err) {
        console.error('Model search error:', err);
        return NextResponse.json({ url: null });
    }
}
