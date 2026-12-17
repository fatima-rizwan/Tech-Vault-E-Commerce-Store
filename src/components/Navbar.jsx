import React from 'react'
import { Link } from 'react-router-dom'
import { ShoppingBag, ShoppingCart } from 'lucide-react'
import { useCart } from '../context/CartContext'

const Navbar = () => {
  const { cartCount } = useCart()

  return (
    <header className='sticky top-0 z-50 bg-[#0C0C0C]/95 backdrop-blur-md text-white shadow-2xl shadow-black/50 border-b border-[#854D0E]/60'>
      <div className="container mx-auto px-3 sm:px-4 md:px-8 py-3 sm:py-4 flex justify-between items-center gap-3">
        <Link to='/' className='min-w-0'>
          <div className='flex items-center gap-2 sm:gap-3 cursor-pointer'>
            <ShoppingBag className='w-6 h-6 sm:w-8 sm:h-8 text-[#FACC15] shrink-0' />
            <h1 className='text-xl sm:text-2xl md:text-4xl font-extrabold tracking-wide sm:tracking-widest uppercase whitespace-nowrap'>
              Tech<span className='text-[#FACC15]'>Vault</span>
            </h1>
          </div>
        </Link>

        <nav className='flex items-center shrink-0'>
          <Link to='/cart' aria-label='Open shopping cart' className='relative p-2 sm:p-3 bg-[#FACC15]/10 rounded-xl hover:bg-[#FACC15]/20 transition duration-200 border border-[#FACC15]/50 shadow-lg cursor-pointer'>
            <ShoppingCart className='w-5 h-5 sm:w-6 sm:h-6 text-[#FACC15]' />
            {cartCount > 0 && (
              <span className='absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-black transform translate-x-1/2 -translate-y-1/2 bg-[#FEF08A] rounded-full min-w-[22px] h-[20px]'>
                {cartCount}
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
