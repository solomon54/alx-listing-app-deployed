const OrderSummary: React.FC<{ bookingDetails: any}> = ({bookingDetails}) => (
    <div className="bg-white text-gray-700 p-6 shadow-md rounded-lg ">
        <h2 className="text-xl font-semibold">Review Order Details</h2>
        <div className="flex flex-col items-center mt-4 md:flex-row lg:flex-row">
            <img src="/images/image 4.png" alt="Property" className="w-full h-96 lg:w-9/12 object-cover rounded-md" />
            <div className="ml-4">
                <h3 className="text-lg font-semibold">{bookingDetails.propertyName}</h3>
                <p className="text-sm text-gray-500">4.76 (365 reviews)</p>
                <p className="text-sm text-gray-500">{bookingDetails.startDate} ↔️ {bookingDetails.totalNights} Nights</p>
            </div>
        </div>

        {/* Price Breakdown */}
        <div className="mt-6">
            <div className="flex justify-between">
                <p>Booking Fee</p>
                <p>{bookingDetails.bookingFee}</p>
            </div>
            <div className="flex justify-between">
                <p>Subtotal</p>
                <p>{bookingDetails.price}</p>
            </div>
            <div className="flex justify-between mt-2 font-smeibold">
                <p>Grand Total</p>
                <p>{bookingDetails.bookingFee + bookingDetails.price  }</p>
            </div>
        </div>
    </div>
);

export default OrderSummary;