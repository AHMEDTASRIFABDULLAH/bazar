import Container from "@/shared/Container";

// components/Payment.jsx
export default function Checkout() {
  return (
  <Container>
      <div className="l mx-auto py-6 min-h-screen">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left: Checkout Form */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h1 className="text-2xl font-bold mb-6">Ghorer Bazar Checkout</h1>

          {/* Phone Number */}
          <section className="mb-6">
            <label className="block text-lg font-semibold mb-2">Phone Number</label>
            <input
              type="text"
              placeholder="Phone Number"
              required
              className="w-full p-3 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </section>

          {/* Delivery Address */}
          <section className="mb-6">
            <h2 className="text-lg font-semibold mb-4">Delivery Address</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="First Name (optional)"
                className="w-full p-3 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <input
                type="text"
                placeholder="Last Name"
                required
                className="w-full p-3 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <input
                type="text"
                placeholder="Address"
                required
                className="w-full p-3 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <input
                type="text"
                placeholder="City"
                required
                className="w-full p-3 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <input
                type="text"
                placeholder="Postal Code (optional)"
                className="w-full p-3 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <input
                type="tel"
                placeholder="Phone"
                required
                className="w-full p-3 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
            <div className="mt-4 flex items-center">
              <input type="checkbox" id="saveInfo" className="mr-2" />
              <label htmlFor="saveInfo" className="text-sm">
                Save this information for next time
              </label>
            </div>
          </section>

          {/* Shipping Method */}
          <section className="mb-6">
            <h3 className="text-lg font-semibold mb-3">Shipping Method</h3>
            <fieldset className="space-y-3">
              <div className="flex justify-between items-center p-3 border border-gray-200 rounded-md cursor-pointer hover:ring-2 hover:ring-blue-400">
                <div className="flex items-center">
                  <input type="radio" name="shippingMethod" value="chattagram" defaultChecked className="mr-3" />
                  <p>Inside Chattagram City</p>
                </div>
                <strong>৳70.00</strong>
              </div>

              <div className="flex justify-between items-center p-3 border border-gray-200 rounded-md cursor-pointer hover:ring-2 hover:ring-blue-400">
                <div className="flex items-center">
                  <input type="radio" name="shippingMethod" value="dhaka" className="mr-3" />
                  <p>Inside Dhaka City</p>
                </div>
                <strong>৳70.00</strong>
              </div>
            </fieldset>
          </section>

          <button className="w-full bg-orange-600 text-white py-3 rounded-md font-semibold hover:bg-blue-700 transition">
            Continue to Payment
          </button>
        </div>

        {/* Right: Order Summary */}
        <aside className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

          {/* Shopping Cart */}
          <div className="border border-gray-200 rounded-md p-4 mb-6">
            <h3 className="text-lg font-semibold mb-4">Shopping Cart</h3>
            <div className="divide-y divide-gray-200">
              <div className="flex items-center py-3">
                <img
                  src="https://cdn.shopify.com/s/files/1/0685/1339/9006/files/Sukkari-Dates-3kg_64x64.jpg?v=1756706365"
                  alt="Sukkari Dates"
                  className="w-16 h-16 object-cover rounded"
                />
                <div className="ml-4 flex-1">
                  <p className="font-medium">Sukkari Mufattal Malaki Dates 3kg</p>
                </div>
                <div className="w-16 text-center">1</div>
                <div className="w-20 text-right font-medium">৳4,000.00</div>
              </div>
            </div>
          </div>

          {/* Cost Summary */}
          <div className="border border-gray-200 rounded-md p-4">
            <h3 className="text-lg font-semibold mb-4">Cost Summary</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>৳4,000.00</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>৳70.00</span>
              </div>
              <div className="flex justify-between mt-2 pt-2 border-t border-gray-200 font-bold">
                <span>Total</span>
                <span>৳4,070.00</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  </Container>
  );
}
