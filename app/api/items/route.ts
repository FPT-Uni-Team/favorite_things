import { NextRequest, NextResponse } from 'next/server';
import { redis, KEYS } from '@/lib/redis';
import { FavoriteItem, CreateFavoriteItem } from '@/lib/types';
import { v4 as uuidv4 } from 'uuid';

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

// GET /api/items - list all active items, with optional ?search= and ?category= filters
export async function GET(req: NextRequest) {
    try {
        const { searchParams } = new URL(req.url);
        const search = searchParams.get('search')?.toLowerCase() ?? '';
        const category = searchParams.get('category')?.toLowerCase() ?? '';

        const ids = await redis.smembers(KEYS.allItems);
        if (!ids || ids.length === 0) return NextResponse.json([]);

        const rawItems = await Promise.all(ids.map((id) => redis.hgetall(KEYS.item(id))));

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        let result: FavoriteItem[] = rawItems
            .filter((item): item is NonNullable<typeof item> => !!item)
            .map(parseItem)
            .filter((item: FavoriteItem) => !item.is_deleted);

        if (search) {
            result = result.filter(
                (item) =>
                    item.name.toLowerCase().includes(search) ||
                    item.description.toLowerCase().includes(search) ||
                    item.tags.some((tag: string) => tag.toLowerCase().includes(search))
            );
        }

        if (category) {
            result = result.filter((item) => item.category.toLowerCase() === category);
        }

        result.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

        return NextResponse.json(result);
    } catch (err) {
        console.error('GET /api/items error:', err);
        return NextResponse.json({ error: 'Failed to fetch items' }, { status: 500 });
    }
}

// POST /api/items - create a new item
export async function POST(req: NextRequest) {
    try {
        const body: CreateFavoriteItem = await req.json();
        const id = uuidv4();
        const now = new Date().toISOString();

        const newItem: FavoriteItem = {
            id,
            name: body.name,
            description: body.description ?? '',
            images: body.images ?? [],
            url: body.url ?? '',
            category: body.category ?? '',
            tags: body.tags ?? [],
            rating: Number(body.rating) || 0,
            created_at: now,
            updated_at: now,
            is_deleted: false,
            deleted_at: null,
        };

        await redis.hset(KEYS.item(id), {
            ...newItem,
            images: JSON.stringify(newItem.images),
            tags: JSON.stringify(newItem.tags),
        } as Record<string, unknown>);
        await redis.sadd(KEYS.allItems, id);

        return NextResponse.json(newItem, { status: 201 });
    } catch (err) {
        console.error('POST /api/items error:', err);
        return NextResponse.json({ error: 'Failed to create item' }, { status: 500 });
    }
}
