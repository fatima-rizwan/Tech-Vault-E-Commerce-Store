import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import OrderConfimation from "./OrderConfirmation";
import { Package, MapPin } from "lucide-react";

const Checkout = () => {
  const { cartTotal, clearCart, cart } = useCart();
  const [deliveryDetails, setDeliveryDetails] = useState({ name: "", address: "", city: "", zip: "" });
  const [isConfirmed, setIsConfirmed] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDeliveryDetails((prev) => ({ ...prev, [name]: value }));
  };

  const handleSumbit = (e) => {
    e.preventDefault();
    clearCart();
    setIsConfirmed(true);
  };

  if (isConfirmed) return <OrderConfimation deliveryDetails={deliveryDetails} />;

  return (
    <div className="container mx-auto px-4 sm:px-6 md:px-8 pt-6 sm:pt-8">
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-7 sm:mb-10 tracking-tight">Finalize Order</h2>
      {cart.length === 0 ? (
        <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-8 text-center">
          <p className="text-gray-300">Your cart is empty. Add products before checkout.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-10 items-start">
          <div className="lg:col-span-2 p-5 sm:p-8 bg-neutral-900 rounded-2xl shadow-2xl border border-neutral-800">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gold-300 mb-6 flex items-center gap-3 border-b border-neutral-700 pb-4">
              <MapPin className="w-6 h-6 sm:w-7 sm:h-7 text-gold-400 shrink-0" />
              <span>Shipping Information</span>
            </h3>

            <form className="space-y-5 sm:space-y-6" onSubmit={handleSumbit}>
              {Object.keys(deliveryDetails).map((key) => (
                <div key={key}>
                  <label htmlFor={key} className="block text-sm font-semibold text-gray-300 capitalize mb-1">
                    {key === "zip" ? "Pin Code " : key}
                  </label>
                  <input
                    type={key === "zip" ? "text" : "text"}
                    inputMode={key === "zip" ? "numeric" : undefined}
                    id={key}
                    name={key}
                    value={deliveryDetails[key]}
                    onChange={handleChange}
                    required
                    className="mt-1 block w-full min-w-0 px-4 sm:px-5 py-3 border border-neutral-700 rounded-xl shadow-inner text-white bg-neutral-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gold-400/50"
                  />
                </div>
              ))}

              <div className="pt-3 sm:pt-6">
                <button type="submit" className="w-full py-3 sm:py-4 px-3 bg-gold-500 text-neutral-950 font-extrabold text-base sm:text-lg rounded-full shadow-lg shadow-gold-900/30 cursor-pointer hover:bg-gold-400 transition duration-300 flex items-center justify-center uppercase tracking-wide">
                  <span>Pay and Confirm Order (₹{cartTotal.toFixed(2)})</span>
                </button>
              </div>
            </form>
          </div>

          <div className="lg:col-span-1 p-5 sm:p-8 bg-neutral-900 rounded-2xl shadow-2xl border border-neutral-800 lg:sticky lg:top-24 h-fit">
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-5 border-b border-neutral-700 pb-3 flex items-center gap-2">
              <Package className="w-6 h-6 text-gold-400 shrink-0" />
              <span>Summary</span>
            </h3>
            <div className="space-y-4 text-gray-400">
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between gap-3 text-sm sm:text-base border-b border-neutral-800 pb-2">
                  <span className="min-w-0 break-words text-gray-300">{item.name} × {item.quantity}</span>
                  <span className="font-medium text-gold-200 whitespace-nowrap">₹{(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
              <div className="space-y-4 pt-2">
                <div className="flex justify-between gap-3 text-base sm:text-lg"><span>Subtotal:</span><span className="font-semibold text-white">₹{cartTotal.toFixed(2)}</span></div>
                <div className="flex justify-between gap-3 text-base sm:text-lg"><span>Shipping (Express):</span><span className="font-semibold text-green-400">Free</span></div>
                <div className="flex justify-between items-start gap-3 pt-5 border-t border-neutral-700">
                  <span className="text-lg sm:text-xl font-extrabold text-white">Total Due:</span>
                  <span className="text-xl sm:text-2xl font-extrabold text-gold-300 text-right">₹{cartTotal.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Checkout;
