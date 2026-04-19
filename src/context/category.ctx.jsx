import { useContext } from 'react'
import { useMemo } from 'react'
import { createContext } from 'react'

const CategoryContext = createContext(null)

export const CategoryContextProvider = ({ children }) => {
  // "tv" | "laptop" | "phone"
  const [category, setCategory] = useState()

  const categoryValue = useMemo(() => ({ category, setCategory }), [category, setCategory])

  return <CategoryContext.Provider value={categoryValue}>{children}</CategoryContext.Provider>
}

export const useCategory = () => {
  const context = useContext(CategoryContext)
  if (!context) {
    return { category: null, setCategory: null }
  }
  return {
    category: context.category,
    setCategory: context.setCategory,
  }
}
