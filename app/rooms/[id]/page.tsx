"use client";

import { useEffect, useState, use } from "react";
import Image from "next/image";
import { MapPin, User, Wifi, CheckCircle, ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { registerLocale } from "react-datepicker";
import { pl } from "date-fns/locale/pl";
registerLocale("pl", pl);

interface RoomDetail {
  id: number;
  room_name: string;
  room_number: number;
  type: string;
  price_per_night: number;
  capacity: number;
  city: string;
  photo: string;
  rating: number;
}

interface BookingDateRange {
  check_in: string;
  check_out: string;
}

export default function RoomPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();

  const [room, setRoom] = useState<RoomDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [bookingLoading, setBookingLoading] = useState(false);

  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);

  const [occupiedDates, setOccupiedDates] = useState<
    { start: Date; end: Date }[]
  >([]);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [telephone, setTelephone] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("karta");

  const calculateCost = () => {
    if (!room || !startDate || !endDate) return { nights: 0, total: 0 };

    const diffTime = endDate.getTime() - startDate.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays <= 0) return { nights: 0, total: 0 };

    const total = diffDays * room.price_per_night + 50;
    return { nights: diffDays, total: total };
  };
  const { nights, total } = calculateCost();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const roomRes = await fetch(`/api/rooms/${id}`);
        const roomData = await roomRes.json();
        setRoom(roomData);

        const bookingRes = await fetch(`/api/rooms/${id}/bookings`);
        const bookingData: BookingDateRange[] = await bookingRes.json();

        const ranges = bookingData.map((b) => ({
          start: new Date(b.check_in),
          end: new Date(b.check_out),
        }));
        setOccupiedDates(ranges);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const handleReservation = async (e: React.FormEvent) => {
    e.preventDefault();
    setBookingLoading(true);

    if (total === 0 || !startDate || !endDate) {
      alert("Wybierz poprawne daty.");
      setBookingLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          roomId: id,
          checkIn: startDate.toISOString(),
          checkOut: endDate.toISOString(),
          firstName,
          lastName,
          email,
          telephone,
          paymentMethod,
        }),
      });

      if (res.ok) {
        alert(`Sukces! Zarezerwowano na ${nights} nocy. Kwota: ${total} PLN.`);
        router.push("/");
      } else {
        const err = await res.json();
        alert("Błąd: " + (err.error || "Wystąpił błąd."));
      }
    } catch (error) {
      console.error(error);
      alert("Błąd połączenia.");
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading)
    return <div className="text-center mt-20 text-xl">Ładowanie...</div>;
  if (!room)
    return (
      <div className="text-center mt-20 text-xl text-red-500">
        Nie znaleziono pokoju.
      </div>
    );

  return (
    <main className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-blue-900 text-white py-8 px-4">
        <div className="max-w-5xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center text-blue-200 hover:text-white mb-6 transition-colors duration-200"
          >
            <ArrowLeft size={20} className="mr-2" />
            Wróć do strony głównej
          </Link>

          <h1 className="text-3xl md:text-4xl font-bold">
            {room.room_name || `Pokój ${room.type}`}
          </h1>
          <div className="flex items-center gap-2 mt-2 text-blue-200">
            <MapPin size={18} />
            <span>{room.city}, Polska</span>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 -mt-6">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
          <div className="relative w-full h-64 md:h-96 bg-gray-200">
            {room.photo && (
              <Image
                src={room.photo}
                alt={room.room_name || "Pokój"}
                fill
                className="object-cover"
              />
            )}
          </div>

          <div className="p-6 md:p-8 flex flex-col md:flex-row gap-8">
            <div className="flex-1">
              <h2 className="text-2xl font-bold mb-4 text-gray-800">
                Udogodnienia
              </h2>
              <ul className="grid grid-cols-2 gap-4 text-gray-600 mb-8">
                <li className="flex items-center gap-2">
                  <User size={20} /> Dla {room.capacity} osób
                </li>
                <li className="flex items-center gap-2">
                  <Wifi size={20} /> Darmowe WiFi
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={20} /> Prywatna łazienka
                </li>
              </ul>
              <p className="text-gray-600">
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Beatae
                provident nemo, consectetur reprehenderit quod eligendi debitis
                a consequuntur, cumque molestias libero iusto vitae omnis
                ratione. A sunt, quidem, enim aspernatur hic, totam eligendi
                mollitia omnis vel dignissimos culpa nemo minima. Commodi nobis,
                at eum ipsa labore quibusdam dolorum alias, fugiat ex quae saepe
                reiciendis quaerat, reprehenderit asperiores aperiam accusantium
                hic natus fugit ipsam dolorem quisquam! Accusantium
                exercitationem repellat nam perferendis, autem porro at rerum
                quisquam necessitatibus facere sunt, qui error nostrum quasi
                fugiat quam earum nobis nulla repudiandae soluta. A laudantium
                beatae corporis, iste voluptates natus recusandae ea magnam
                autem!
              </p>
            </div>

            <div className="w-full md:w-96 bg-gray-50 p-6 rounded-xl border border-gray-200 h-fit">
              <h3 className="text-xl font-bold mb-4 text-gray-900">
                Zarezerwuj pobyt
              </h3>

              <form onSubmit={handleReservation} className="space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  <div className="flex flex-col">
                    <label className="text-xs font-bold text-gray-600 mb-1">
                      Przyjazd
                    </label>
                    <DatePicker
                      selected={startDate}
                      onChange={(date) => setStartDate(date)}
                      selectsStart
                      startDate={startDate}
                      endDate={endDate}
                      minDate={new Date()}
                      excludeDateIntervals={occupiedDates}
                      locale="pl"
                      dateFormat="dd/MM/yyyy"
                      className="w-full p-2 border rounded text-sm text-gray-900"
                      placeholderText="Wybierz datę"
                      required
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="text-xs font-bold text-gray-600 mb-1">
                      Wyjazd
                    </label>
                    <DatePicker
                      selected={endDate}
                      onChange={(date) => setEndDate(date)}
                      selectsEnd
                      startDate={startDate}
                      endDate={endDate}
                      minDate={startDate || new Date()}
                      excludeDateIntervals={occupiedDates}
                      locale="pl"
                      dateFormat="dd/MM/yyyy"
                      className="w-full p-2 border rounded text-sm text-gray-900"
                      placeholderText="Wybierz datę"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-gray-600">
                    Imię
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full p-2 border rounded text-sm text-gray-900"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-600">
                    Nazwisko
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full p-2 border rounded text-sm text-gray-900"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-600">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    className="w-full p-2 border rounded text-sm text-gray-900"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-600">
                    Telefon
                  </label>
                  <input
                    type="tel"
                    className="w-full p-2 border rounded text-sm text-gray-900"
                    value={telephone}
                    onChange={(e) => setTelephone(e.target.value)}
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-gray-600">
                    Metoda płatności
                  </label>
                  <select
                    className="w-full p-2 border rounded text-sm text-gray-900"
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  >
                    <option value="karta">Karta płatnicza</option>
                    <option value="blik">BLIK</option>
                    <option value="przelew">Przelew tradycyjny</option>
                    <option value="gotowka">Gotówka na miejscu</option>
                  </select>
                </div>

                <div className="pt-4 border-t mt-4">
                  <div className="flex justify-between text-sm text-gray-600 mb-1">
                    <span>
                      {nights} nocy x {room.price_per_night} PLN:
                    </span>
                    <span>{nights * room.price_per_night} PLN</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-600 mb-1">
                    <span>Podatki i opłaty:</span>
                    <span>50 PLN</span>
                  </div>

                  <div className="flex justify-between text-xl font-bold text-blue-900 mb-4 pt-2 border-t border-dashed">
                    <span>Razem do zapłaty:</span>
                    <span>{total > 0 ? `${total} PLN` : "..."}</span>
                  </div>

                  <button
                    type="submit"
                    disabled={bookingLoading}
                    className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-bold py-3 px-4 rounded-lg transition shadow-md"
                  >
                    {bookingLoading ? "Przetwarzanie..." : "Potwierdź i zapłać"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
