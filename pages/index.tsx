// pages/index.tsx
import { useEffect, useState } from "react";
import axios from "axios";
import Layout from "@/components/layout/Layout";
import { HERO_BG } from "@/constants";
import PropertyCard from "@/components/layout/PropertyCard";
import { PropertyProps } from "@/interfaces"; // ← we use the project's real interface

export default function Home() {
  const [properties, setProperties] = useState<PropertyProps[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const response = await axios.get("/api/properties/properties");
        setProperties(response.data);
      } catch (error) {
        console.error("Error fetching properties:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProperties();
  }, []);

  if (loading) {
    return (
      <Layout>
        <div className="flex justify-center items-center min-h-[60vh]">
          <p className="text-xl text-gray-600">Loading properties...</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Hero Section - keeping original look */}
      <section
        className="w-full h-[70vh] bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: `url(${HERO_BG.src})` }}>
        <div className="text-center text-white px-6">
          <h1 className="text-4xl sm:text-5xl font-bold drop-shadow-lg">
            Find your favorite place here!
          </h1>
          <p className="mt-4 text-lg sm:text-xl drop-shadow">
            The best prices for over 2 million properties worldwide.
          </p>
        </div>
      </section>

      {/* Simple listing - exactly as requested style */}
      <section className="px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {properties.map((property) => (
            <PropertyCard key={property.name} property={property} />
            // ↑ Using name as key because there's no id in PropertyProps
          ))}
        </div>
      </section>
    </Layout>
  );
}
