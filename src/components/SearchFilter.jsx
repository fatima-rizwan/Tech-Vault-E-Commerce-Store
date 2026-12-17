import React from 'react'
import { Search, X } from 'lucide-react'

const SearchFilter = ({ searchTerm, setSearchTerm }) => {
  return (
    <div className='mb-5 p-3 sm:p-5 bg-neutral-900 rounded-2xl shadow-xl border border-neutral-800'>
      <div className='flex items-center border border-neutral-700 rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-gold-400/50 transition duration-300 bg-neutral-800'>
        <Search className='w-5 h-5 text-gold-400 ml-3 sm:ml-4 shrink-0' />
        <input
          type="text"
          placeholder='Search products by name or feature...'
          className='min-w-0 w-full p-3 sm:p-4 outline-none text-white bg-neutral-800 placeholder-gray-500 text-sm sm:text-base font-medium'
          aria-label='Search Products'
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        {searchTerm && (
          <button type="button" onClick={() => setSearchTerm('')} aria-label="Clear search" title="Clear search" className='mr-2 sm:mr-3 p-2 rounded-lg text-gray-400 hover:text-gold-200 hover:bg-neutral-700 transition shrink-0'>
            <X className='w-5 h-5' />
          </button>
        )}
      </div>
    </div>
  )
}

export default SearchFilter
