import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET() {
  try {
    const bookings = await prisma.booking.findMany({
      include: {
        customer: true, 
        room: true,
        payment: true // Dołączamy informację o płatności
      },
      orderBy: { check_in: 'desc' }
    });
    return NextResponse.json(bookings);
  } catch (error) {
    return NextResponse.json({ error: 'Błąd pobierania rezerwacji' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { roomId, checkIn, checkOut, firstName, lastName, email, telephone, paymentMethod } = body;

    // Walidacja podstawowa
    if (!roomId || !email || !checkIn || !checkOut) {
        return NextResponse.json({ error: 'Brak wymaganych danych' }, { status: 400 });
    }

    // 1. Pobieramy pokój z bazy, żeby znać jego aktualną cenę (nie ufamy cenie z Frontendu)
    const room = await prisma.room.findUnique({
        where: { id: parseInt(roomId) }
    });

    if (!room) {
        return NextResponse.json({ error: 'Nie znaleziono pokoju' }, { status: 404 });
    }

    // 2. Obliczamy liczbę dni i kwotę na serwerze
    const startDate = new Date(checkIn);
    const endDate = new Date(checkOut);
    const diffTime = endDate.getTime() - startDate.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays <= 0) {
        return NextResponse.json({ error: 'Data wyjazdu musi być później niż przyjazdu' }, { status: 400 });
    }

    // Wzór: (Dni * Cena za noc) + 50 PLN opłaty
    const totalAmount = (diffDays * room.price_per_night) + 50;

    // 3. Tworzymy lub aktualizujemy klienta
    const customer = await prisma.customer.upsert({
      where: { email: email },
      update: {
        first_name: firstName,
        last_name: lastName,
        telephone: telephone, 
      },
      create: {
        first_name: firstName,
        last_name: lastName,
        email: email,
        telephone: telephone,
      }
    });

    // 4. TRANSACTION: Tworzymy Rezerwację ORAZ Płatność w jednej operacji
    // Dzięki temu mamy pewność, że rezerwacja nie powstanie bez płatności
    const result = await prisma.$transaction(async (tx) => {
        
        // A. Tworzymy rezerwację
        const newBooking = await tx.booking.create({
            data: {
                customer_id: customer.id,
                room_id: parseInt(roomId), 
                check_in: startDate,
                check_out: endDate,
                status: 'confirmed', // Od razu potwierdzona, bo płacimy
                when_created: new Date()
            }
        });

        // B. Tworzymy wpis w tabeli Payment
        const newPayment = await tx.payment.create({
            data: {
                booking_id: newBooking.id,
                amount: totalAmount,      // Kwota wyliczona na serwerze
                payment_date: new Date(), // Dzisiejsza data
                method: paymentMethod || 'karta' // Metoda wybrana w formularzu
            }
        });

        return { newBooking, newPayment };
    });

    return NextResponse.json({ 
        message: 'Rezerwacja udana', 
        booking: result.newBooking,
        payment: result.newPayment
    }, { status: 201 });

  } catch (error) {
    console.error("Błąd API:", error);
    return NextResponse.json({ error: 'Błąd tworzenia rezerwacji' }, { status: 500 });
  }
}