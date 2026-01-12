import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const customerId = parseInt(id);

    const customer = await prisma.customer.findUnique({
      where: { id: customerId },
      include: { bookings: true },
    });

    if (!customer) {
      return NextResponse.json(
        { error: "Nie znaleziono klienta" },
        { status: 404 }
      );
    }

    return NextResponse.json(customer);
  } catch (error) {
    return NextResponse.json({ error: "Błąd serwera" }, { status: 500 });
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const id = parseInt(params.id);
    const body = await request.json();

    const updatedCustomer = await prisma.customer.update({
      where: { id },
      data: {
        first_name: body.first_name,
        last_name: body.last_name,
        email: body.email,
        telephone: body.telephone ? parseInt(body.telephone) : undefined,
      },
    });

    return NextResponse.json(updatedCustomer);
  } catch (error) {
    return NextResponse.json(
      { error: "Błąd aktualizacji danych" },
      { status: 500 }
    );
  }
}
export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const id = parseInt(params.id);
    await prisma.customer.delete({
      where: { id },
    });

    return NextResponse.json({ message: "Klient usunięty pomyślnie" });
  } catch (error: any) {
    if (error.code === "P2003") {
      return NextResponse.json(
        {
          error:
            "Nie można usunąć klienta, ponieważ posiada on historię rezerwacji.",
        },
        { status: 409 }
      );
    }
    return NextResponse.json(
      { error: "Błąd usuwania klienta" },
      { status: 500 }
    );
  }
}
