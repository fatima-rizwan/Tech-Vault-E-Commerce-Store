import React from 'react'
import { CheckCircle } from 'lucide-react'
import { Link } from 'react-router-dom'

const OrderConfirmation = ({ deliveryDetails }) => {
  return (
    <div className="container mx-auto px-4 sm:px-6 md:px-8 pt-8 sm:pt-12">
      <div className='p-6 sm:p-8 md:p-12 bg-neutral-900 rounded-3xl shadow-2xl max-w-2xl mx-auto text-center mt-5 sm:mt-12 border border-green-700 text-white'>
        <CheckCircle className='w-16 h-16 sm:w-24 sm:h-24 text-green-500 mx-auto mb-5 sm:mb-6 drop-shadow-lg' />
        <h2 className='text-2xl sm:text-3xl md:text-4xl font-extrabold text-white mb-4'>Order Confirmed!</h2>
        <p className='text-base sm:text-lg text-gray-300 mb-6'>Your transaction is complete. A confirmation email has been sent to your account.</p>

        <div className='p-4 sm:p-6 bg-green-900/30 border border-green-700 rounded-xl font-mono text-left inline-block text-green-300 text-sm max-w-full break-words'>
          <p className='font-semibold text-base sm:text-lg mb-1'>{deliveryDetails?.name}</p>
          <p>{deliveryDetails?.address}</p>
          <p>{deliveryDetails?.city}, {deliveryDetails?.zip}</p>
        </div>

        <Link to={"/"} className="mt-8 sm:mt-10 px-5 py-3 sm:py-4 bg-gold-500 text-neutral-950 font-extrabold rounded-full shadow-lg shadow-gold-900/30 cursor-pointer hover:bg-gold-400 transition duration-300 flex items-center justify-center uppercase tracking-wide">
          Continue Shopping
        </Link>
      </div>
    </div>
  )
}

export default OrderConfirmation
