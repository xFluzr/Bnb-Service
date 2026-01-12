/* TODO */
// DODAC SERDUSZKA DO BAZY DANYCH A NIE TYLKO LOKALNIE
import { useState } from "react";
import { MapPin, Heart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface HotelCardProps {
  id: number;
  name: string;
  city: string;
  price: number;
  rating: number;
  imageUrl: string;
  reviewCount: number;
  capacity: number;
}

export default function HotelCard({
  id,
  name,
  city,
  price,
  rating,
  imageUrl,
  reviewCount,
  capacity,
}: HotelCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [currentReviewCount, setCurrentReviewCount] = useState(reviewCount);

  const handleLikeClick = () => {
    if (isLiked) {
      setCurrentReviewCount((prev) => prev - 1);
      setIsLiked(false);
    } else {
      setCurrentReviewCount((prev) => prev + 1);
      setIsLiked(true);
    }
  };

  const getRatingLabel = (score: number) => {
    if (score < 5.0) return "Słabe";
    if (score <= 7.4) return "Średnie";
    if (score <= 9.0) return "Dobre";
    return "Bardzo dobre";
  };

  const ratingLabel = getRatingLabel(rating);

  return (
    <div className="flex flex-col md:flex-row border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition bg-white h-full">
      <div className="relative w-full md:w-64 h-48 md:h-auto flex-shrink-0">
        <Image src={imageUrl} alt={name} fill className="object-cover" />

        <button
          onClick={handleLikeClick}
          className="absolute top-2 right-2 bg-white p-1.5 rounded-full shadow opacity-80 hover:opacity-100 transition"
        >
          <Heart
            size={20}
            className={`transition-colors duration-300 ${
              isLiked
                ? "fill-red-500 text-red-500"
                : "text-gray-600 hover:text-red-500"
            }`}
          />
        </button>
      </div>

      <div className="p-4 flex flex-col flex-1 justify-between">
        <div>
          <div className="flex justify-between items-start">
            <div>
              <Link href={`/rooms/${id}`}>
                <h3 className="text-xl font-bold text-blue-600 hover:underline cursor-pointer mb-1">
                  {name}
                </h3>
              </Link>
              <div className="flex items-center text-sm text-blue-500 mb-2">
                <MapPin size={14} className="mr-1" />
                <span className="underline cursor-pointer">{city}, Polska</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="text-right">
                <p className="text-sm font-semibold text-gray-800">
                  {ratingLabel}
                </p>
                <p className="text-xs text-gray-500 animate-pulse-once">
                  {currentReviewCount} opinii
                </p>
              </div>
              <div
                className={`text-white font-bold p-2 rounded-t-lg rounded-br-lg text-sm ${
                  rating >= 9 ? "bg-blue-900" : "bg-blue-700"
                }`}
              >
                {rating.toFixed(1)}
              </div>
            </div>
          </div>

          <p className="text-sm text-green-700 font-semibold mt-2">
            Bezpłatne odwołanie rezerwacji
          </p>
          <p className="text-xs text-gray-500 mt-1">
            Pojemność: {capacity} os. • Tylko 1 pokój w tej cenie!
          </p>
        </div>

        <div className="flex justify-end items-end mt-4">
          <div className="text-right">
            <p className="text-xs text-gray-500">1 noc, {capacity} dorosłych</p>
            <p className="text-2xl font-bold text-gray-900">{price} PLN</p>
            <p className="text-xs text-gray-500 mb-2">
              + 50 PLN podatków i opłat
            </p>

            <Link
              href={`/rooms/${id}`}
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded transition text-center"
            >
              Zobacz dostępność
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
