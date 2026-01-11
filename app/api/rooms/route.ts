import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const page = parseInt(searchParams.get('page') || '1');
  const limit = 3;
  const skip = (page - 1) * limit;

  const search = searchParams.get('search') || '';
  const guests = parseInt(searchParams.get('guests') || '1');
  const sort = searchParams.get('sort') || 'recommended';

  try {
    const whereCondition: any = {
      is_active: true,
      capacity: { gte: guests }
    };

    if (search) {
      whereCondition.OR = [
        { room_name: { contains: search, mode: 'insensitive' } },
        { type: { contains: search, mode: 'insensitive' } },
        { city: { contains: search, mode: 'insensitive' } }
      ];
    }

    let orderByCondition: any = { id: 'asc' };

    switch (sort) {
      case 'price_asc':
        orderByCondition = { price_per_night: 'asc' };
        break;
      case 'price_desc':
        orderByCondition = { price_per_night: 'desc' };
        break;
      case 'rating_desc':
        orderByCondition = { rating: 'desc' };
        break;
      case 'capacity_desc':
        orderByCondition = { capacity: 'desc' };
        break;
    }

    const rooms = await prisma.room.findMany({
      where: whereCondition,
      take: limit,
      skip: skip,
      orderBy: orderByCondition
    });

    const totalCount = await prisma.room.count({ where: whereCondition });

    return NextResponse.json({
      data: rooms,
      meta: {
        total: totalCount,
        page: page,
        hasMore: skip + rooms.length < totalCount
      }
    });

  } catch (error) {
    return NextResponse.json({ error: 'Błąd serwera' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const existingRoom = await prisma.room.findFirst({
      where: { room_number: Number(body.room_number) }
    });

    if (existingRoom) {
      return NextResponse.json({ error: 'Pokój już istnieje!' }, { status: 409 });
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
        city: body.city || "Rzeszów",
        reviews_count: Number(body.reviews_count) || 0,
        is_active: true                  
      }
    });

    return NextResponse.json(newRoom, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Błąd tworzenia' }, { status: 500 });
  }
}