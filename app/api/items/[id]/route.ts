import { NextRequest, NextResponse } from 'next/server';
import { redis, KEYS } from '@/lib/redis';
import { FavoriteItem, UpdateFavoriteItem } from '@/lib/types';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function parseItem(item: any): FavoriteItem {
    return {
        ...item,
        images: typeof item.images === 'string' ? JSON.parse(item.images) : (item.images ?? []),
        tags: typeof item.tags === 'string' ? JSON.parse(item.tags) : (item.tags ?? []),
        rating: Number(item.rating),
        is_deleted: item.is_deleted === true || item.is_deleted === 'true',
    };
}

// GET /api/items/[id]
export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    try {
        const item = await redis.hgetall(KEYS.item(id));
        if (!item) return NextResponse.json({ error: 'Not found' }, { status: 404 });
        return NextResponse.json(parseItem(item));
    } catch (err) {
        console.error(`GET /api/items/${id} error:`, err);
        return NextResponse.json({ error: 'Failed to fetch item' }, { status: 500 });
    }
}

// PUT /api/items/[id]
export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    try {
        const existing = await redis.hgetall(KEYS.item(id));
        if (!existing) return NextResponse.json({ error: 'Not found' }, { status: 404 });

        const body: UpdateFavoriteItem = await req.json();
        const now = new Date().toISOString();

        const updated: Record<string, unknown> = { updated_at: now };
        if (body.name !== undefined) updated.name = body.name;
        if (body.description !== undefined) updated.description = body.description;
        if (body.url !== undefined) updated.url = body.url;
        if (body.category !== undefined) updated.category = body.category;
        if (body.rating !== undefined) updated.rating = body.rating;
        if (body.images !== undefined) updated.images = JSON.stringify(body.images);
        if (body.tags !== undefined) updated.tags = JSON.stringify(body.tags);

        await redis.hset(KEYS.item(id), updated);

        const newItem = await redis.hgetall(KEYS.item(id));
        return NextResponse.json(parseItem(newItem));
    } catch (err) {
        console.error(`PUT /api/items/${id} error:`, err);
        return NextResponse.json({ error: 'Failed to update item' }, { status: 500 });
    }
}

// DELETE /api/items/[id] - soft delete
export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    try {
        const existing = await redis.hgetall(KEYS.item(id));
        if (!existing) return NextResponse.json({ error: 'Not found' }, { status: 404 });

        const now = new Date().toISOString();
        await redis.hset(KEYS.item(id), {
            is_deleted: 'true',
            deleted_at: now,
            updated_at: now,
        } as Record<string, unknown>);

        return NextResponse.json({ success: true });
    } catch (err) {
        console.error(`DELETE /api/items/${id} error:`, err);
        return NextResponse.json({ error: 'Failed to delete item' }, { status: 500 });
    }
}
