'use client';

interface SearchBarProps {
  destination: string;
  setDestination: (value: string) => void;
  checkIn: string;
  setCheckIn: (value: string) => void;
  checkOut: string;
  setCheckOut: (value: string) => void;
  guests: number;
  setGuests: (value: number) => void;
  onSearch: () => void;
}

export default function SearchBar({
  destination,
  setDestination,
  checkIn,
  setCheckIn,
  checkOut,
  setCheckOut,
  guests,
  setGuests,
  onSearch
}: SearchBarProps) {

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(); 
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-lg max-w-5xl mx-auto flex flex-col md:flex-row gap-4 items-center -mt-8 relative z-10 border border-gray-200">
      <form onSubmit={handleSubmit} className="contents">
        
        <div className="flex-1 w-full md:w-auto flex items-center border border-gray-300 rounded p-2 bg-gray-50">

          <input
            type="text"
            placeholder="Dokąd się wybierasz?"
            className="bg-transparent outline-none w-full text-gray-900 placeholder-gray-500"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto border border-gray-300 rounded p-2 bg-gray-50">

          <input
            type="date"
            className="bg-transparent outline-none text-gray-900 text-sm"
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
          />
          <span className="text-gray-400">-</span>
          <input
            type="date"
            className="bg-transparent outline-none text-gray-900 text-sm"
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
          />
        </div>
        <div className="flex items-center border border-gray-300 rounded p-2 bg-gray-50 w-full md:w-40">
          <span className="text-gray-400 mr-2">👤</span>
          <input
            type="number"
            min="1"
            className="bg-transparent outline-none w-full text-gray-900"
            value={guests}
            onChange={(e) => setGuests(parseInt(e.target.value) || 1)}
          />
          <span className="text-gray-500 text-sm ml-1">os.</span>
        </div>

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded w-full md:w-auto transition shadow-md"
        >
          Szukaj
        </button>
      </form>
    </div>
  );
}