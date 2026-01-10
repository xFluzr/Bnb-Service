import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const roomId = parseInt(params.id);
    const updatedRoom = await prisma.room.update({
      where: { id: roomId },
      data: {
        is_active: body.is_active
      }
    });

    return NextResponse.json({ message: 'Status pokoju zaktualizowany', room: updatedRoom });
  } catch (error) {
    return NextResponse.json({ error: 'Nie udało się zmienić statusu' }, { status: 500 });
  }
}