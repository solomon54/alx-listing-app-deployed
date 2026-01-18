// pages/property/[id].tsx
import { useRouter } from "next/router";
import { useState, useEffect } from "react";
import axios from "axios";
import Layout from "@/components/layout/Layout";
import PropertyDetail from "@/components/layout/PropertyDetail";
import BookingForm from "@/components/booking/BookingForm";
import type { PropertyProps } from "@/interfaces";

export default function PropertyDetailPage() {
  const router = useRouter();
  const { id } = router.query;

  const [property, setProperty] = useState<PropertyProps | null>(null);
  const [status, setStatus] = useState<
    "loading" | "success" | "notfound" | "error"
  >("loading");

  useEffect(() => {
    if (!router.isReady) return;
    if (!id || Array.isArray(id)) {
      setStatus("notfound");
      return;
    }

    const numericId = Number(id);
    if (!Number.isInteger(numericId) || numericId <= 0) {
      setStatus("notfound");
      return;
    }

    let ignore = false;

    const load = async () => {
      try {
        const { data } = await axios.get<PropertyProps>(
          `/api/properties/${numericId}`,
          {
            timeout: 10000, // prevent hanging forever
          }
        );

        if (!ignore) {
          setProperty(data);
          setStatus("success");
        }
      } catch (err: any) {
        if (!ignore) {
          setStatus(err?.response?.status === 404 ? "notfound" : "error");
        }
      }
    };

    load();

    return () => {
      ignore = true;
    };
  }, [router.isReady, id]);

  if (status === "loading") {
    return (
      <Layout>
        <div className="min-h-[60vh] grid place-items-center">
          <div className="text-center">
            <div className="animate-spin h-8 w-8 mx-auto mb-4 border-4 border-blue-500 border-t-transparent rounded-full" />
            <p className="text-gray-600">Loading property...</p>
          </div>
        </div>
      </Layout>
    );
  }

  if (status === "notfound") {
    return (
      <Layout>
        <div className="min-h-[60vh] grid place-items-center text-center px-4">
          <div>
            <h1 className="text-4xl font-bold text-gray-800 mb-4">404</h1>
            <p className="text-xl text-gray-600 mb-8">Property not found</p>
            <button
              onClick={() => router.push("/")}
              className="px-8 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors">
              Back to Home
            </button>
          </div>
        </div>
      </Layout>
    );
  }

  if (status === "error") {
    return (
      <Layout>
        <div className="min-h-[60vh] grid place-items-center text-center px-4">
          <div>
            <h1 className="text-3xl font-bold text-red-600 mb-4">
              Something went wrong
            </h1>
            <p className="text-gray-600 mb-8">
              Please try again later or contact support
            </p>
            <button
              onClick={() => router.reload()}
              className="px-8 py-3 bg-gray-800 text-white rounded-lg hover:bg-gray-900">
              Try Again
            </button>
          </div>
        </div>
      </Layout>
    );
  }

  // success case
  return (
    <Layout>
      <PropertyDetail property={property!} />
      <BookingForm />
    </Layout>
  );
}
