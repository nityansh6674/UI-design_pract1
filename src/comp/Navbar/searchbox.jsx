import React from 'react'
import { Search } from 'lucide-react'

const SearchBox = () => {
  return (
    <div className="relative w-90">
      <input
        type="text"
        placeholder="Type Something to Search..."
        className="w-full border rounded-lg py-2 pl-4 pr-12 bg-white text-black"
      />

      <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-white text-black p-2 rounded-md">
        <Search size={16} />
      </button>
    </div>
  )
}

export default SearchBox