import CancllationPolicy from "./CancellationPolicy";

const BookingForm = () => (
<div className="bg-white text-gray-700 p-6 rounded-lg shadow-md lg:order-2">
    <h2 className="text-xl font-semibold">Contact Detail</h2>
    
    <form>
    {/* Contact Information */}
    <div className="grid grid-cols-2 gap-4">
        <div>
            <label htmlFor="firstName">First Name</label>
            <input type="text" id="firstName" className="border border-gray-400 p-2 w-full mt-2" />
        </div>
        <div>
            <label htmlFor="lastName">Last Name</label>
            <input type="text" id="lastName" className="border border-gray-400 p-2 w-full mt-2"/>
        </div>
    </div>
    <div className="grid grid-cols-2 gap-4 mt-4">
        <div>
            <label htmlFor="email">Email</label>
            <input type="email" id="email" className="border border-gray-400 p-2 w-full mt-2"/>
        </div>
    </div>

    {/* Payment Information */}
    <h2 className="text-xl font-semibold mt-6">Pay with</h2>
    <div className="mt-4">
        <label htmlFor="cardNumber"> Card Number</label>
        <input type="text" id="cardNumber" className="border border-gray-400 p-2 w-full mt-2"/>
    </div>
    <div className="grid grid-cols-2 gap-4 mt-4">
        <div>
            <label htmlFor="expirationDate">Expiration Date</label>
            <input type="text" id="expirationDtae" className="border border-gray-400 p-2 w-full mt-2" />
        </div>
        <div>

            <label htmlFor="cvv">Cvv</label>
            <input type="text" id="cvv" className="border border-gray-400 p-2 w-full mt-2" />
        </div>
    </div>

    {/* Biiling Address */}
    <h2 className="text-xl font-semibold mt-6">Billing Adress</h2>
    <div className="mt-4">
        <label htmlFor="address"> Street Address</label>
        <input type="text" name="addres" id="address" className="border border-gray-400 p-2 w-full mt-2"/>
    </div>
    <div className="grid grid-cols-2 gap-4 mt-4">
        <div>
            <label htmlFor="city">City</label>
            <input type="text" name="city" id="city" className="border border-gray-400 p-2 w-full mt-2"/>
        </div>
        <div>
            <label htmlFor="state">State</label>
            <input type="text" name="state" id="state" className="border border-gray-400 p-2 w-full mt-2" />
        </div>
    </div>
    <div className="grid grid-cols-2 gap-4 mt-4">
        <div>
            <label htmlFor="zip">Zip Code</label>
            <input type="text" name="zip" id="zip" className="border border-gray-400  p-2 w-full mt-2" />
        </div>
        <div>
            <label htmlFor="country">Country</label>
            <input type="text" name="country" id="country" className="border border-gray-400 p-2 w-full mt-2"/>
        </div>
    </div>

    {/* Submition Button */}
    <button className="mt-6 bg-green-500 text-white py-2 rounded-md w-full"> Confirm & Pay</button>
</form>

<CancllationPolicy />
</div>

);


export default BookingForm;