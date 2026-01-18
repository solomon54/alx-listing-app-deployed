// components/property/ReviewSection.tsx
import axios from "axios";
import { useState, useEffect } from "react";

// Option A: Simple inline type (recommended for small component)
const ReviewSection = ({ propertyId }: { propertyId: string | number }) => {
  const [reviews, setReviews] = useState<any[]>([]); // ← improve later
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        // Optional: coerce to string if your API expects string IDs
        const id = String(propertyId);
        const response = await axios.get(`/api/properties/${id}/reviews`);
        setReviews(response.data);
      } catch (error) {
        console.error("Error fetching reviews:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, [propertyId]);

  if (loading) {
    return <div className="py-4 text-gray-500">Loading reviews...</div>;
  }

  if (reviews.length === 0) {
    return (
      <div className="py-6 text-center text-gray-500">No reviews yet.</div>
    );
  }

  return (
    <div className="space-y-6">
      {reviews.map((review) => (
        <div key={review.id} className="border-b pb-4 last:border-b-0">
          <p className="text-gray-800">{review.comment}</p>
          {/* Add more fields when you have proper review type */}
        </div>
      ))}
    </div>
  );
};

export default ReviewSection;
