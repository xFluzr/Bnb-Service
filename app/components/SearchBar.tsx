'use client';

import { useState } from 'react';
import { Search, Calendar, User, MapPin } from 'lucide-react';

export default function SearchBar() {
  const [location, setLocation] = useState('');
  const [dates, setDates] = useState({ checkIn: '', checkOut: '' });
  const [guests, setGuests] = useState(2);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Szukam:', { location, dates, guests });
  };

  return (
    <div className="bg-white p-1 rounded-lg shadow-xl max-w-5xl mx-auto -mt-8 relative z-10 border border-gray-200">
      <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-2">
        
        <div className="flex-1 flex items-center bg-gray-50 rounded px-4 py-3 hover:bg-gray-100 transition border-2 border-transparent focus-within:border-blue-600">
          <MapPin className="text-gray-500 mr-3" size={20} />
          <input
            type="text"
            placeholder="Dokąd się wybierasz?"
            className="bg-transparent w-full outline-none text-gray-800 placeholder-gray-500 font-medium"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
        </div>

        <div className="flex-1 flex items-center bg-gray-50 rounded px-4 py-3 hover:bg-gray-100 transition">
          <Calendar className="text-gray-500 mr-3" size={20} />
          <div className="flex gap-2 w-full">
            <input
              type="date"
              className="bg-transparent outline-none text-gray-700 text-sm w-full"
              onChange={(e) => setDates({ ...dates, checkIn: e.target.value })}
            />
            <span className="text-gray-400">-</span>
            <input
              type="date"
              className="bg-transparent outline-none text-gray-700 text-sm w-full"
              onChange={(e) => setDates({ ...dates, checkOut: e.target.value })}
            />
          </div>
        </div>

        <div className="w-full md:w-48 flex items-center bg-gray-50 rounded px-4 py-3 hover:bg-gray-100 transition">
          <User className="text-gray-500 mr-3" size={20} />
          <input
            type="number"
            min="1"
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
            className="bg-transparent outline-none text-gray-800 font-medium w-full"
          />
          <span className="text-gray-500 text-sm ml-1">os.</span>
        </div>

        <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded text-lg transition shadow-md">
          Szukaj
        </button>
      </form>
    </div>
  );
}