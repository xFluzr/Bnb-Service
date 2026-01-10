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

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const existingRoom = await prisma.room.findFirst({
      where: { room_number: Number(body.room_number) }
    });

    if (existingRoom) {
      return NextResponse.json(
        { error: `Pokój o numerze ${body.room_number} już istnieje!` }, 
        { status: 409 } 
      );
    }

  
    const newRoom = await prisma.room.create({
      data: {
        room_name: body.room_name,       
        room_number: Number(body.room_number),
        type: body.type,                 
        capacity: Number(body.capacity),
        price_per_night: Number(body.price_per_night),
        rating: Number(body.rating) || 8, 
        photo: body.photo || null,       
        is_active: true                  
      }
    });

    return NextResponse.json(newRoom, { status: 201 });
  } catch (error) {
    console.error("Błąd tworzenia pokoju:", error);
    return NextResponse.json({ error: 'Błąd podczas tworzenia pokoju' }, { status: 500 });
  }
}