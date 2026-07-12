import { revalidatePath, revalidateTag } from 'next/cache';
import { NextResponse } from 'next/server';
import { parseBody } from 'next-sanity/webhook';

export async function POST(request) {
  try {
    const { isValidSignature } = await parseBody(request, process.env.SANITY_REVALIDATE_SECRET, true);
    if (!isValidSignature) return new Response('Invalid signature', { status: 401 });
    revalidateTag('portfolio');
    revalidatePath('/', 'layout');
    return NextResponse.json({ revalidated: true, now: Date.now() });
  } catch (error) {
    return new Response(error.message, { status: 500 });
  }
}
