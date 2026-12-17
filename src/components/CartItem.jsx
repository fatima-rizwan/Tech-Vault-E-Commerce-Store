import React from 'react'
import { useCart } from '../context/CartContext'
import { X } from 'lucide-react'

const CartItem = ({ item }) => {
  const { addToCart, removeFromCart } = useCart()
  const increaseQ = () => addToCart(item)
  const decreaseQ = () => removeFromCart(item.id)

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 sm:p-6 mb-4 bg-neutral-900 rounded-xl shadow-2xl border border-neutral-800 transition duration-300 hover:border-gold-700/50">
      <div className="flex items-center gap-3 sm:gap-4 w-full sm:w-auto min-w-0">
        <img src={item.image} alt={item.name} className='w-20 h-20 sm:w-24 sm:h-24 shrink-0 object-contain bg-white rounded-lg border-2 border-neutral-700' />
        <div className='grow min-w-0'>
          <h3 className='text-base sm:text-xl font-bold text-white line-clamp-2'>{item.name}</h3>
          <p className="text-base sm:text-lg text-gold-300 font-semibold mt-1">₹{item.price.toFixed(2)}</p>
        </div>
      </div>

      <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-3 sm:gap-4">
        <div className="flex items-center border border-neutral-700 rounded-full overflow-hidden shadow-lg shrink-0">
          <button aria-label="Decrease quantity" className="text-gray-300 bg-neutral-800 hover:bg-neutral-700 transition w-9 h-9" onClick={decreaseQ}>-</button>
          <span className="px-3 text-base font-bold text-white bg-neutral-800">{item.quantity}</span>
          <button aria-label="Increase quantity" onClick={increaseQ} className="text-gray-300 bg-neutral-800 hover:bg-neutral-700 transition w-9 h-9">+</button>
        </div>
        <p className="font-extrabold text-gold-200 min-w-24 text-right hidden sm:block">₹{(item.price * item.quantity).toFixed(2)}</p>
        <button aria-label={`Remove ${item.name}`} onClick={() => removeFromCart(item.id, true)} className="p-3 bg-red-800/20 text-red-400 rounded-full hover:bg-red-800/40 transition duration-150 shadow-md shrink-0">
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  )
}

export default CartItem
