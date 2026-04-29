import { useContext, useMemo, createContext, useState } from 'react'

const CategoryContext = createContext(null)

export const CategoryContextProvider = ({ children }) => {
  // "tv" | "laptop" | "phone"
  const [category, setCategory] = useState('tv')
  // "listing" | "cart"
  const [pageType, setPageType] = useState('listing')
  const [cart, setCart] = useState([])

  const categoryValue = useMemo(
    () => ({
      category,
      setCategory,
      pageType,
      setPageType,
      cart,
      setCart,
    }),
    [category, setCategory, pageType, setPageType, cart, setCart]
  )

  return <CategoryContext.Provider value={categoryValue}>{children}</CategoryContext.Provider>
}

export const useCategory = () => {
  const context = useContext(CategoryContext)
  if (!context) {
    return {
      category: null,
      setCategory: () => {},
      pageType: 'listing',
      setPageType: () => {},
      cart: [],
      setCart: () => {},
    }
  }
  return {
    category: context.category,
    setCategory: context.setCategory,
    pageType: context.pageType,
    setPageType: context.setPageType,
    cart: context.cart,
    setCart: context.setCart,
  }
}
