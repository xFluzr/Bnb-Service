import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const onlyAvailable = searchParams.get('available');

  try {
    const whereCondition = onlyAvailable === 'true' 
      ? { is_active: true } 
      : {};

    const rooms = await prisma.room.findMany({
      where: whereCondition,
      orderBy: { room_number: 'asc' }
    });

    return NextResponse.json(rooms);
  } catch (error) {
    return NextResponse.json({ error: 'Błąd podczas pobierania pokoi' }, { status: 500 });
  }
}