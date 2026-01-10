import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// METODA GET (Pobieranie pokoju)
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> } // ZMIANA: Promise
) {
  try {
    // ZMIANA: await params
    const { id } = await params;
    const roomId = parseInt(id);

    const room = await prisma.room.findUnique({
      where: { id: roomId }
    });

    if (!room) {
      return NextResponse.json({ error: 'Nie znaleziono pokoju' }, { status: 404 });
    }

    return NextResponse.json(room);
  } catch (error) {
    return NextResponse.json({ error: 'Błąd serwera' }, { status: 500 });
  }
}

// METODA PATCH (Edycja pokoju)
export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> } // ZMIANA: Promise
) {
  try {
    const { id } = await params; // ZMIANA: await params
    const roomId = parseInt(id);
    
    const body = await request.json();
    
    const updatedRoom = await prisma.room.update({
      where: { id: roomId },
      data: {
        is_active: body.is_active
      }
    });

    return NextResponse.json({ message: 'Status zaktualizowany', room: updatedRoom });
  } catch (error) {
    return NextResponse.json({ error: 'Nie udało się zmienić statusu' }, { status: 500 });
  }
}