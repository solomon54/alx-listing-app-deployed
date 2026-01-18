// components/layout/PropertyCard.tsx
import Link from "next/link";
import { PropertyProps } from "@/interfaces";

interface PropertyCardProps {
  property: PropertyProps;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  return (
    <Link href={`/property/${property.id}`} className="group block">
      {/* Note: we use name as identifier for now because there's no id */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden transition-transform group-hover:scale-[1.02] duration-300 h-full flex flex-col">
        <div className="relative">
          <img
            src={property.image}
            alt={property.name}
            className="w-full h-52 object-cover"
            onError={(e) => {
              e.currentTarget.src = "/images/fallback-property.jpg";
            }}
          />
        </div>

        <div className="p-4 flex flex-col grow">
          <h3 className="font-semibold text-gray-800 text-lg line-clamp-2">
            {property.name}
          </h3>

          <p className="text-sm text-gray-500 mt-1">
            {property.address.city}, {property.address.country}
          </p>

          <div className="mt-3 flex items-center justify-between">
            <p className="text-xl font-bold text-indigo-700">
              ${property.price}
              <span className="text-sm font-normal text-gray-500">
                {" "}
                / night
              </span>
            </p>

            <div className="flex items-center gap-1">
              <span className="text-yellow-500">★</span>
              <span>{property.rating}</span>
            </div>
          </div>

          {/* Optional: show offers */}
          <div className="mt-2 text-sm text-gray-600">
            {property.offers.occupants} guests · {property.offers.bed} ·{" "}
            {property.offers.shower}
          </div>

          {property.discount && property.discount !== "" && (
            <div className="mt-2 inline-block bg-red-100 text-red-700 px-2 py-1 rounded text-xs font-medium">
              {property.discount}% OFF
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
