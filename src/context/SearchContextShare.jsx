import React, { useState,createContext } from 'react'
export const SearchContext = createContext()

function SearchContextShare({children}) {
    const [searchKey,setSearchKey] = useState('')//for sharing data globally
  return (
   <SearchContext.Provider value={{searchKey,setSearchKey}}> 
   {children}
   </SearchContext.Provider>
  )
}

export default SearchContextShare
