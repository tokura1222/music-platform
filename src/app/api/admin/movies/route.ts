import { NextResponse } from 'next/server';
import { verifyAdminSession } from '@/lib/admin-auth';
import { getAllMovies } from '@/lib/movies';

export async function GET() {
    try {
        // The admin_token cookie is only a UI hint and can be set by anyone;
        // the signed admin_session cookie is the real check.
        const isAdmin = await verifyAdminSession();
        if (!isAdmin) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const movies = await getAllMovies({ includeHidden: true });
        return NextResponse.json(movies);

    } catch (error) {
        console.error('Failed to fetch movies:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
