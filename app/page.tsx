"use client";

import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import HotelCard from "./components/HotelCard";

interface RoomFromDB {
  id: number;
  room_name: string | null;
  room_number: number;
  type: string;
  price_per_night: number;
  capacity: number;
  photo: string | null;
  rating: number | null;
  city: string;
  reviews_count: number;
}

export default function Home() {
  const [rooms, setRooms] = useState<RoomFromDB[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [sortOption, setSortOption] = useState("recommended");

  const [destination, setDestination] = useState("");
  const [guests, setGuests] = useState(2);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");

  const fetchRooms = async (
    pageNumber: number,
    currentSort: string,
    resetList = false
  ) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: pageNumber.toString(),
        sort: currentSort,
        search: destination,
        guests: guests.toString(),
        checkIn: checkIn,
        checkOut: checkOut,
      });

      const res = await fetch(`/api/rooms?${params.toString()}`);
      const data = await res.json();
      console.log("")
      if (resetList) {
        setRooms(data.data);
      } else {
        setRooms((prev) => [...prev, ...data.data]);
      }

      setHasMore(data.meta.hasMore);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRooms(1, sortOption, true);
  }, []);

  const handleSearch = () => {
    setPage(1);
    fetchRooms(1, sortOption, true);
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newSort = e.target.value;
    setSortOption(newSort);
    setPage(1);
    fetchRooms(1, newSort, true);
  };

  const handleShowMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchRooms(nextPage, sortOption, false);
  };

  return (
    <main className="min-h-screen bg-gray-100">
      <div className="bg-blue-900 text-white pt-10 pb-20 px-4">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-5xl font-bold mb-4">Znajdź swój kolejny pobyt</h1>
          <p className="text-xl">
            Szukaj ofert w hotelach, domach i nie tylko...
          </p>
        </div>
      </div>

      <div className="px-4">
        <SearchBar
          destination={destination}
          setDestination={setDestination}
          checkIn={checkIn}
          setCheckIn={setCheckIn}
          checkOut={checkOut}
          setCheckOut={setCheckOut}
          guests={guests}
          setGuests={setGuests}
          onSearch={handleSearch}
        />
      </div>

      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
          <div className="flex items-baseline gap-4">
            <h2 className="text-2xl font-bold text-gray-800">Odkryj wyniki</h2>
            <span className="text-gray-500">
              {rooms.length} ofert widocznych
            </span>
          </div>

          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-gray-700">
              Sortuj według:
            </label>
            <select
              value={sortOption}
              onChange={handleSortChange}
              className="border border-gray-300 rounded-md p-2 text-sm bg-white text-gray-900 focus:ring-2 focus:ring-blue-500 outline-none cursor-pointer"
            >
              <option value="recommended">Polecane</option>
              <option value="price_asc">Cena: od najniższej</option>
              <option value="price_desc">Cena: od najwyższej</option>
              <option value="rating_desc">Ocena: najwyższa</option>
              <option value="capacity_desc">Liczba osób: największa</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {rooms.map((room) => (
            <HotelCard
              key={room.id}
              name={
                room.room_name || `Pokój ${room.type} nr ${room.room_number}`
              }
              city={room.city}
              id={room.id}
              price={room.price_per_night}
              rating={room.rating || 0}
              reviewCount={room.reviews_count}
              capacity={room.capacity}
              imageUrl={
                room.photo ||
                "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1000"
              }
            />
          ))}

          {rooms.length === 0 && !loading && (
            <p className="text-center text-gray-500 py-10">
              Brak dostępnych pokoi spełniających kryteria.
            </p>
          )}
        </div>

        {hasMore && (
          <div className="flex justify-center mt-10">
            <button
              onClick={handleShowMore}
              disabled={loading}
              className="bg-white border border-blue-600 text-blue-600 hover:bg-blue-50 font-bold py-3 px-10 rounded-full transition shadow-sm disabled:opacity-50"
            >
              {loading ? "Ładowanie..." : "Zobacz więcej wyników"}
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
