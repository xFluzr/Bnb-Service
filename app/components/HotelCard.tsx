import { Star, MapPin } from 'lucide-react';
import Image from 'next/image';

// Typujemy propsy zgodnie z Twoim modelem Prisma (w uproszczeniu)
interface HotelCardProps {
  name: string;
  city: string;
  price: number;
  rating: number;
  imageUrl: string;
  reviewCount: number;
}

export default function HotelCard({ name, city, price, rating, imageUrl, reviewCount }: HotelCardProps) {
  return (
    <div className="flex flex-col md:flex-row border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition bg-white h-full">
      {/* Obrazek */}
      <div className="relative w-full md:w-64 h-48 md:h-auto flex-shrink-0">
        <Image
          src={imageUrl}
          alt={name}
          fill
          className="object-cover"
        />
        {/* Serduszko ulubione (opcjonalne) */}
        <button className="absolute top-2 right-2 bg-white p-1.5 rounded-full shadow opacity-80 hover:opacity-100">
             Love
        </button>
      </div>

      {/* Treść */}
      <div className="p-4 flex flex-col flex-1 justify-between">
        <div>
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-xl font-bold text-blue-600 hover:underline cursor-pointer mb-1">{name}</h3>
              <div className="flex items-center text-sm text-blue-500 mb-2">
                <MapPin size={14} className="mr-1" />
                <span className="underline cursor-pointer">{city}, Polska</span>
              </div>
            </div>
            
            {/* Ocena */}
            <div className="flex items-center gap-2">
                <div className="text-right">
                    <p className="text-sm font-semibold text-gray-800">Bardzo dobry</p>
                    <p className="text-xs text-gray-500">{reviewCount} opinii</p>
                </div>
                <div className="bg-blue-900 text-white font-bold p-2 rounded-t-lg rounded-br-lg text-sm">
                    {rating.toFixed(1)}
                </div>
            </div>
          </div>

          <p className="text-sm text-green-700 font-semibold mt-2">
            Bezpłatne odwołanie rezerwacji
          </p>
          <p className="text-xs text-gray-500 mt-1">
            2 łóżka pojedyncze • Tylko 1 pokój w tej cenie!
          </p>
        </div>

        {/* Cena i przycisk */}
        <div className="flex justify-end items-end mt-4">
            <div className="text-right">
                <p className="text-xs text-gray-500">1 noc, 2 dorosłych</p>
                <p className="text-2xl font-bold text-gray-900">{price} PLN</p>
                <p className="text-xs text-gray-500 mb-2">+ 50 PLN podatków i opłat</p>
                <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded transition">
                    Zobacz dostępność 
                </button>
            </div>
        </div>
      </div>
    </div>
  );
}