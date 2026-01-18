// components/property/PropertyDetail.tsx
import { PropertyProps } from "@/interfaces";

interface PropertyDetailProps {
  property: PropertyProps;
}

export default function PropertyDetail({ property }: PropertyDetailProps) {
  return (
    <div className="min-h-screen text-gray-700 bg-gray-50">
      {/* Hero / Main Image Section */}
      <div className="relative h-[60vh] sm:h-[70vh] w-full">
        <img
          src={property.image}
          alt={property.name}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.currentTarget.src = "/images/fallback-property.jpg";
          }}
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/30 to-transparent" />

        {/* Overlay Info */}
        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10 text-white">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-3xl sm:text-5xl font-bold drop-shadow-lg">
              {property.name}
            </h1>

            <p className="mt-3 text-lg sm:text-xl drop-shadow">
              {property.address.city}, {property.address.state},{" "}
              {property.address.country}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-2 text-xl">
                <span className="text-yellow-400">★</span>
                <span className="font-semibold">{property.rating}</span>
              </div>

              <div className="text-3xl font-bold">
                ${property.price}
                <span className="text-lg font-normal opacity-90"> / night</span>
              </div>

              {property.discount && property.discount !== "" && (
                <div className="bg-red-600 text-white px-4 py-1 rounded-full font-medium">
                  {property.discount}% OFF
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Left - Description & Details */}
          <div className="lg:col-span-2 space-y-10">
            {/* Quick Info */}
            <div className="bg-white rounded-xl shadow-md p-6 sm:p-8">
              <h2 className="text-2xl font-semibold mb-6">
                Property Highlights
              </h2>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
                <div>
                  <p className="text-gray-500">Guests</p>
                  <p className="text-xl font-medium">
                    {property.offers.occupants}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500">Bedrooms</p>
                  <p className="text-xl font-medium">{property.offers.bed}</p>
                </div>
                <div>
                  <p className="text-gray-500">Bathrooms</p>
                  <p className="text-xl font-medium">
                    {property.offers.shower}
                  </p>
                </div>
              </div>
            </div>

            {/* Categories/Tags */}
            <div className="flex flex-wrap gap-3">
              {property.category.map((cat) => (
                <span
                  key={cat}
                  className="bg-indigo-100 text-indigo-800 px-4 py-2 rounded-full text-sm font-medium">
                  {cat}
                </span>
              ))}
            </div>

            {/* Description placeholder (you can make this dynamic later) */}
            <div>
              <h2 className="text-2xl font-semibold mb-4">About this place</h2>
              <p className="text-gray-700 leading-relaxed">
                Experience luxury living in this stunning {property.name}{" "}
                located in the heart of {property.address.city}. Perfect for
                families, groups, or romantic getaways with its{" "}
                {property.offers.bed} and breathtaking views. Enjoy modern
                amenities and easy self check-in.
              </p>
            </div>
          </div>

          {/* Right - Booking Sidebar (placeholder) */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8 sticky top-8">
              <h3 className="text-2xl font-bold mb-6">
                ${property.price} / night
              </h3>

              {property.discount && property.discount !== "" && (
                <p className="text-green-600 font-medium mb-6">
                  Save {property.discount}% with current offer!
                </p>
              )}

              <button className="w-full bg-indigo-600 text-white py-4 rounded-xl text-lg font-semibold hover:bg-indigo-700 transition-colors mb-4">
                Reserve Now
              </button>

              <p className="text-center text-sm text-gray-500">
                You won&apos;t be charged yet
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
