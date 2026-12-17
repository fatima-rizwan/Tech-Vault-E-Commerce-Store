import React from "react";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
import CartItem from "../components/CartItem";
import { ChevronLeft, Zap } from "lucide-react";

const Cart = () => {
  const { cart, cartTotal, cartCount } = useCart()

  return (
    <div className="container mx-auto px-4 sm:px-6 md:px-8 pt-6 sm:pt-8">
      <div className="flex items-center mb-7 sm:mb-10">
        <Link to={'/'} className="flex items-center text-gray-400 hover:text-gold-300 transition duration-150 font-semibold text-base sm:text-lg">
          <ChevronLeft className="w-6 h-6 mr-1" />
          <span>Back To Store</span>
        </Link>
      </div>

      <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white mb-7 sm:mb-10 tracking-tight">Shopping Cart ( {cartCount} )</h2>

      {cart.length === 0 ? (
        <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-8 sm:p-12 text-center">
          <p className="text-lg sm:text-xl text-gray-300">Your cart is currently empty.</p>
          <Link to="/" className="inline-flex mt-5 px-6 py-3 rounded-full bg-gold-500 text-neutral-950 font-bold hover:bg-gold-400">Explore Products</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-10 items-start">
          <div className="lg:col-span-2 space-y-4">
            {cart.map(item => <CartItem key={item.id} item={item} />)}
          </div>

          <div className="lg:col-span-1 p-5 sm:p-8 bg-neutral-900 rounded-2xl shadow-2xl border border-neutral-800 lg:sticky lg:top-24 h-fit">
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-5 border-b border-neutral-700 pb-3 flex items-center gap-2">
              <span className="text-gold-400">₹</span>
              <span>Order Summary</span>
            </h3>
            <div className="space-y-4 text-gray-400">
              <div className="flex justify-between gap-3 text-base sm:text-lg"><span>Subtotal:</span><span className="font-semibold text-white">₹{cartTotal.toFixed(2)}</span></div>
              <div className="flex justify-between gap-3 text-base sm:text-lg"><span>Shipping (Express):</span><span className="font-semibold text-green-400">Free</span></div>
              <div className="flex justify-between items-start gap-3 pt-5 border-t border-neutral-700">
                <span className="text-lg sm:text-xl font-extrabold text-white">Estimated Total:</span>
                <span className="text-base sm:text-xl md:text-2xl font-extrabold text-gold-300 text-right">₹{cartTotal.toFixed(2)}</span>
              </div>
            </div>
            <Link to={"/checkout"} className="w-full mt-8 py-3 sm:py-4 px-3 bg-gold-500 text-neutral-950 font-extrabold text-base sm:text-lg rounded-full shadow-lg shadow-gold-900/30 cursor-pointer hover:bg-gold-400 transition duration-300 flex items-center justify-center gap-2 uppercase tracking-wide">
              <Zap className="w-6 h-6" />
              <span>Proceed Securely</span>
            </Link>
            <p className="text-xs text-gray-500 text-center mt-4">All transactions are encrypted and secure.</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default Cart
