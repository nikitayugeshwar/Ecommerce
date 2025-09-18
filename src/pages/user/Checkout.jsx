import React from "react";

const Checkout = () => {
  return (
    <div className="w-full min-h-screen bg-white p-10 relative">
      {/* Breadcrumb */}
      <p className="text-sm text-gray-500 mb-6">HOME &gt; CHECKOUT</p>

      {/* Title */}
      <h1 className="text-2xl font-semibold flex items-center gap-2 mb-2">
        🛒 Check Out
      </h1>
      <p className="text-gray-500 mb-10 max-w-lg">
        Lorem Ipsum is simply dummy text of the printing and typesetting
        industry.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Left Section: Shipping Form */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-lg font-medium mb-4">Shipping Information</h2>
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="First Name"
              className="border p-3 rounded"
            />
            <input
              type="text"
              placeholder="Last Name"
              className="border p-3 rounded"
            />
            <input
              type="email"
              placeholder="Email Address"
              className="border p-3 rounded"
            />
            <input
              type="text"
              placeholder="Phone Number"
              className="border p-3 rounded"
            />
            <input
              type="text"
              placeholder="Street Address 1"
              className="border p-3 rounded col-span-2"
            />
            <input
              type="text"
              placeholder="Street Address 2"
              className="border p-3 rounded col-span-2"
            />
            <input
              type="text"
              placeholder="Country"
              className="border p-3 rounded"
            />
            <input
              type="text"
              placeholder="State"
              className="border p-3 rounded"
            />
            <input
              type="text"
              placeholder="City"
              className="border p-3 rounded"
            />
            <input
              type="text"
              placeholder="Postcode"
              className="border p-3 rounded"
            />
          </div>

          {/* Gift Message */}
          <div className="space-y-3">
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" className="accent-black" />
              Add a Gift Message
            </label>
            <input
              type="text"
              placeholder="Recipient's Name"
              className="border p-3 rounded w-full"
            />
            <textarea
              placeholder="Add your Message"
              className="border p-3 rounded w-full h-24"
            ></textarea>
          </div>

          <button className="w-full bg-black text-white py-3 rounded-md">
            Save
          </button>
        </div>

        {/* Right Section: Order + Shipping Summary */}
        <div className="space-y-6">
          {/* Order Summary */}
          <div className="border p-6 rounded-lg space-y-3">
            <h2 className="text-lg font-medium">ORDER SUMMARY</h2>
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>₹ 350.00</span>
            </div>
            <div className="flex justify-between">
              <span>Lorem</span>
              <span>₹ 30.00</span>
            </div>
            <div className="flex justify-between">
              <span>Lorem (Lorem ipsum dolor sit amet.)</span>
              <span>₹ 40.00</span>
            </div>
            <hr />
            <div className="flex justify-between font-semibold text-lg">
              <span>Grand Total</span>
              <span>₹ 470.00</span>
            </div>
            <button className="w-full bg-black text-white py-3 rounded-md">
              Pay Now
            </button>
          </div>

          {/* Shipping Summary */}
          <div className="border p-6 rounded-lg">
            <h2 className="text-lg font-medium mb-2">SHIPPING SUMMARY</h2>
            <p className="text-sm leading-relaxed">
              <strong>SHIP TO:</strong>
              <br />
              Mr. Lorem
              <br />
              Miami, Lorem
              <br />
              Lorem ipsum dolor sit amet
              <br />
              United States
              <br />
              +1 234 567 8900
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
