import { useState, useEffect } from 'react'
import Filters from '../../components/Filters/Filters'
import Products from '../../components/Products/Products'
import SpecialDeal from '../../components/SpecialDeal/SpecialDeal'
import './Main.module.scss'

const Main = ({ category, setCategory, cart, setCart }) => {
  const [isDealVisible, setIsDealVisible] = useState(true)
  const [appliedFilters, setAppliedFilters] = useState({
    brand: 'All Brands',
    minPrice: 0,
    maxPrice: 5000,
  })

  useEffect(() => {
    setAppliedFilters({
      brand: 'All Brands',
      minPrice: 0,
      maxPrice: 5000,
    })
  }, [category])

  return (
    <main>
      <aside>
        <Filters category={category} onApply={setAppliedFilters} />
        {isDealVisible && (
          <SpecialDeal onRemove={() => setIsDealVisible(false)} />
        )}
      </aside>
      <section>
        <Products
          category={category}
          cart={cart}
          setCart={setCart}
          filters={appliedFilters}
        />
      </section>
    </main>
  )
}

export default Main
