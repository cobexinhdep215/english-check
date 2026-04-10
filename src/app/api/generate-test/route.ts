import { NextResponse } from 'next/server';
import { calculateTest } from '@/lib/scoringEngine';

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { grade, format, duration, mixRatio } = body;

        // Validate
        if (!grade || !format || !duration) {
            return NextResponse.json({ error: 'Missing parameters' }, { status: 400 });
        }

        const testResult = calculateTest(Number(grade), format, Number(duration) as 15 | 60 | 90, Number(mixRatio));

        return NextResponse.json(testResult, { status: 200 });
    } catch (error: any) {
        console.error('API Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
