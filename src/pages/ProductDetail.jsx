import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { initialProducts } from '../data/product'
import { ChevronLeft, ShoppingCart, Tag, Zap } from 'lucide-react'
import { useCart } from '../context/CartContext'

const ProductDetail = () => {
  const { addToCart } = useCart()
  const { id } = useParams()
  const product = initialProducts.find((data) => data.id === Number(id))

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <p className="text-xl text-white font-semibold">Product not found</p>
        <Link to="/" className="inline-flex mt-5 text-gold-300 hover:text-gold-200">Back to Store</Link>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 md:px-8 bg-neutral-900 min-h-screen rounded-2xl shadow-2xl my-5 sm:my-8 p-4 sm:p-6 md:p-10 lg:p-12 border border-neutral-800">
      <Link to={'/'} className='inline-flex items-center text-gray-400 hover:text-gold-300 transition duration-150 mb-7 sm:mb-10 font-semibold text-base sm:text-lg'>
        <ChevronLeft className="w-6 h-6 mr-1" />
        <span>Back To Store</span>
      </Link>

      <div className='grid grid-cols-1 lg:grid-cols-2 gap-7 lg:gap-12 items-start'>
        <div className='w-full max-w-2xl mx-auto bg-white rounded-2xl overflow-hidden'>
          <img src={product.image} alt={product.name} className='w-full h-64 sm:h-80 md:h-[420px] object-contain rounded-2xl' />
        </div>

        <div className='flex flex-col min-w-0'>
          <h1 className='text-2xl sm:text-3xl md:text-4xl font-extrabold text-white mb-4 leading-tight tracking-tight'>{product.name}</h1>
          <p className='text-2xl sm:text-3xl font-extrabold text-gold-300 mb-5'>₹ {product.price.toFixed(2)}</p>
          <h2 className='text-lg sm:text-xl font-bold text-gray-200 mb-3 border-b border-gold-900/50 pb-2 flex items-center gap-2'>
            <Tag className='w-5 h-5 text-gold-400' />
            <span>Product Overview</span>
          </h2>
          <p className='text-gray-400 text-base sm:text-lg leading-relaxed mb-5'>{product.description}</p>

          <ul className="space-y-3 text-gray-300 p-4 bg-neutral-800 rounded-xl border border-neutral-700">
            <li className="flex items-start gap-3 text-sm sm:text-base"><Zap className="w-5 h-5 shrink-0 text-gold-400" /><span>High-Quality, Professional Grade Materials</span></li>
            <li className="flex items-start gap-3 text-sm sm:text-base"><Zap className="w-5 h-5 shrink-0 text-gold-400" /><span>Comprehensive 1-Year Manufacturer Warranty</span></li>
            <li className="flex items-start gap-3 text-sm sm:text-base"><Zap className="w-5 h-5 shrink-0 text-gold-400" /><span>Immediate Shipping for In-Stock Items</span></li>
          </ul>

          <div className='mt-6 space-y-3 flex flex-col'>
            <button onClick={() => addToCart(product)} className='w-full py-3 px-4 bg-gold-500 text-neutral-950 font-bold rounded-full shadow-lg shadow-gold-900/30 cursor-pointer hover:bg-gold-400 transition duration-300 flex items-center justify-center gap-2 uppercase tracking-wide'>
              <ShoppingCart className='w-6 h-6' />
              <span>Add to Cart</span>
            </button>
            <Link to={'/'} className='w-full py-3 border-2 border-gold-500 text-gold-300 font-bold rounded-full cursor-pointer hover:bg-gold-500/10 transition duration-300 uppercase tracking-wide text-center'>Keep Shopping</Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail
