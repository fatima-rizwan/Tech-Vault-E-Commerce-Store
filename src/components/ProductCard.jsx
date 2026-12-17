import React from 'react'
import { Link } from 'react-router-dom'
import { ShoppingCart } from 'lucide-react'
import { useCart } from '../context/CartContext'

const ProductCard = ({ product }) => {
  const { addToCart } = useCart()

  return (
    <div className='bg-neutral-900 rounded-2xl shadow-xl overflow-hidden flex flex-col h-full transition duration-300 transform border border-neutral-800 group hover:-translate-y-1 hover:shadow-gold-900/30 hover:border-gold-700/60'>
      <Link to={`/product/${product.id}`} className='relative cursor-pointer overflow-hidden bg-white'>
        <img src={product.image} alt={product.name} className='w-full h-48 sm:h-52 lg:h-56 object-contain object-center transition duration-500 group-hover:scale-105' />
        <div className='absolute bottom-0 left-0 bg-gold-500/95 text-neutral-950 px-3 sm:px-5 py-2 text-base sm:text-lg font-extrabold rounded-tr-xl shadow-lg'>
          ₹ {product.price.toFixed(2)}
        </div>
      </Link>

      <div className='p-4 sm:p-5 flex flex-col grow'>
        <Link to={`/product/${product.id}`} className='text-lg sm:text-xl font-extrabold text-white mb-2 cursor-pointer hover:text-gold-300 transition duration-200 line-clamp-1'>
          <h3>{product.name}</h3>
        </Link>
        <p className='text-gray-400 text-sm mb-4 line-clamp-3 flex-grow'>{product.description}</p>
        <div className='flex items-center text-xs text-gray-500 mb-4'>
          <span className='px-3 py-1 bg-neutral-800 border border-neutral-700 rounded-full font-semibold'>{product.category}</span>
        </div>
        <button onClick={() => addToCart(product)} className='w-full py-3 px-3 bg-gold-500 text-neutral-950 font-bold rounded-full shadow-lg shadow-gold-900/30 cursor-pointer hover:bg-gold-400 transition duration-300 flex items-center justify-center gap-2 uppercase tracking-wide text-sm sm:text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-300'>
          <ShoppingCart className='w-5 h-5' />
          <span>Add to Cart</span>
        </button>
      </div>
    </div>
  )
}

export default ProductCard
