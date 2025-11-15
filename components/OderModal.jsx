"use client";
import { useAuth } from "@/shared/AuthContext";
import { useState } from "react";
import { FiX } from "react-icons/fi";
import { AiOutlineCheckCircle } from "react-icons/ai";
import { GiPartyPopper } from "react-icons/gi";
import axios from "axios";

export default function OrderModal() {
  const [formData, setFormData] = useState(null);
  const { isModal, setIsModal, addCart, totalPrice } = useAuth();

  const shippingCharge =
    formData?.shipping === "outside"
      ? 130
      : formData?.shipping === "chittagong"
      ? 70
      : 70;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const data = {
      name: form.name.value,
      phone: form.phone.value,
      address: form.address.value,
      shipping: form.shipping.value,
      coupon: form.coupon.value,
      note: form.note.value,
      subtotal: totalPrice,
    };
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/create-order`,
        data
      );
      console.log("Order Response:", response.data);
      setFormData(data);
    } catch (error) {
      console.error("Order Error:", error);
      alert("Something went wrong while placing your order.");
    } finally {
    }
  };

  if (!isModal) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black/40 z-50"
        onClick={() => setIsModal(false)}
      />
      <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center z-50 p-4">
        <div className="bg-white w-full max-w-md rounded-lg shadow-lg overflow-y-auto max-h-full relative">
          <div className="flex justify-between items-center p-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold">Cash on Delivery</h2>
            <FiX
              className="text-2xl cursor-pointer"
              onClick={() => setIsModal(false)}
            />
          </div>

          {!formData ? (
            <form onSubmit={handleSubmit} className="p-4 flex flex-col gap-4">
              <p className="text-gray-700">
                Enter your details to place the order
              </p>

              <div className="flex flex-col">
                <label className="mb-1 font-medium">Name*</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  className="border border-gray-300 rounded px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-orange-500"
                  required
                />
              </div>

              <div className="flex flex-col">
                <label className="mb-1 font-medium">Phone Number*</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  className="border border-gray-300 rounded px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-orange-500"
                  required
                />
              </div>

              <div className="flex flex-col">
                <label className="mb-1 font-medium">Address*</label>
                <textarea
                  name="address"
                  placeholder="Address"
                  className="border border-gray-300 rounded px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-orange-500"
                  required
                />
              </div>

              <div className="flex flex-col">
                <label className="mb-1 font-medium">Shipping Method</label>
                <select
                  name="shipping"
                  className="border border-gray-300 rounded px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-orange-500"
                >
                  <option value="dhaka">Inside Dhaka City - Tk 70.00</option>
                  <option value="chittagong">
                    Inside Chittagong City - Tk 70.00
                  </option>
                  <option value="outside">
                    Outside Dhaka & Chittagong - Tk 130.00
                  </option>
                </select>
              </div>

              <div className="flex flex-col">
                <label className="mb-1 font-medium">Coupon Code</label>
                <input
                  type="text"
                  name="coupon"
                  placeholder="Enter coupon code"
                  className="border border-gray-300 rounded px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <div className="flex flex-col">
                <label className="mb-1 font-medium">Note</label>
                <textarea
                  name="note"
                  placeholder="Any special instructions?"
                  className="border border-gray-300 rounded px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <div className="border-t border-gray-100 pt-4">
                <h3 className="font-medium mb-2">Order Summary</h3>
                <div className="flex justify-between font-medium mt-2">
                  <span>Subtotal</span>
                  <span>Tk {totalPrice}</span>
                </div>
              </div>

              <button
                type="submit"
                className="bg-orange-500 text-white py-2 rounded mt-4 w-full hover:bg-orange-600"
              >
                Place Order
              </button>
            </form>
          ) : (
            <div className="p-6 flex flex-col items-center gap-4 text-center">
              <GiPartyPopper className="text-4xl text-orange-500" />
              <AiOutlineCheckCircle className="text-4xl text-green-500" />
              <h2 className="text-xl font-semibold">
                Thank you for your purchase!
              </h2>
              <p className="text-gray-700">
                We will contact you soon to confirm your order.
              </p>

              <div className="mt-4 w-full text-left">
                <h3 className="font-medium mb-2">Order Summary:</h3>
                {addCart.map((item, idx) => (
                  <p key={idx}>
                    {item.quantity} x {item.name} - Tk{" "}
                    {(
                      item.subtotal || item.price * item.quantity
                    ).toLocaleString()}
                  </p>
                ))}
                <p className="font-medium mt-2">
                  Shipping: Tk {shippingCharge}
                </p>
                <p className="font-semibold">
                  Total: Tk {total.toLocaleString()}
                </p>
                <p>Name: {formData.name}</p>
                <p>Phone: {formData.phone}</p>
                <p>Address: {formData.address}</p>
                {formData.note && <p>Note: {formData.note}</p>}
              </div>

              <div className="mt-4 text-left w-full">
                <h3 className="font-medium mb-2">Contact us:</h3>
                <p>WhatsApp: +8801321208940</p>
                <p>Hotline: 09642-922922</p>
              </div>

              <button
                onClick={() => setIsModal(false)}
                className="mt-6 bg-orange-500 text-white py-2 rounded w-full hover:bg-orange-600"
              >
                Close
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
