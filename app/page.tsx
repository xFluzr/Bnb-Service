import SearchBar from './components/SearchBar';
import HotelCard from './components/HotelCard';

// Przykładowe dane (zastąp je danymi z Prisma)
const MOCK_HOTELS = [
  {
    id: 1,
    name: "Hotel Grand Rzeszów",
    city: "Rzeszów",
    price: 350,
    rating: 8.9,
    reviewCount: 1240,
    imageUrl: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1000",
  },
  {
    id: 2,
    name: "Apartamenty Rynek",
    city: "Kraków",
    price: 420,
    rating: 9.5,
    reviewCount: 530,
    imageUrl: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 3,
    name: "Willa w Górach",
    city: "Zakopane",
    price: 280,
    rating: 7.8,
    reviewCount: 120,
    imageUrl: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=1000",
  }
];

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100">
      
      {/* Hero Section (Nagłówek) */}
      <div className="bg-blue-900 text-white pt-10 pb-20 px-4">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-5xl font-bold mb-4">Znajdź swój kolejny pobyt</h1>
          <p className="text-xl">Szukaj ofert w hotelach, domach i nie tylko...</p>
        </div>
      </div>

      {/* Wyszukiwarka */}
      <div className="px-4">
        <SearchBar />
      </div>

      {/* Sekcja Wyników */}
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Odkryj Polskę</h2>
            <a href="#" className="text-blue-600 hover:bg-blue-50 px-3 py-1 rounded transition">Zobacz więcej</a>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {MOCK_HOTELS.map((hotel) => (
            <HotelCard 
                key={hotel.id}
                name={hotel.name}
                city={hotel.city}
                price={hotel.price}
                rating={hotel.rating}
                reviewCount={hotel.reviewCount}
                imageUrl={hotel.imageUrl}
            />
          ))}
        </div>
      </div>
    </main>
  );
}