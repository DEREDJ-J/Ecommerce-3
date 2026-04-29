import { useState, useEffect, useMemo } from 'react'
import { Button } from '../Button/Button'
import { Select } from '../Select/Select'
import css from './Filters.module.scss'
import { products } from '../../data/products'

const Filters = ({ category, onApply }) => {
  const [brand, setBrand] = useState('All Brands')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('5000')

  // Вычисляем список брендов для текущей категории
  const availableBrands = useMemo(() => {
    const brands = products
      .filter((p) => p.category === category)
      .map((p) => p.brand)
    return ['All Brands', ...new Set(brands)]
  }, [category])

  // Сброс фильтров при смене категории
  useEffect(() => {
    setBrand('All Brands')
    setMinPrice('')
    setMaxPrice('5000')
  }, [category])

  const handleApply = () => {
    onApply({
      brand,
      minPrice: minPrice === '' ? 0 : Number(minPrice),
      maxPrice: maxPrice === '' ? Infinity : Number(maxPrice),
    })
  }

  return (
    <div aria-label="filters" className={css.filters}>
      <h4>Filters</h4>
      <Select
        label={'Brand'}
        options={availableBrands}
        value={brand}
        onChange={setBrand}
      />
      <div className={css.priceRange}>
        <label>Price Range</label>
        <div>
          <input
            type="text"
            inputMode="numeric"
            placeholder="0"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
          />
          <input
            type="text"
            inputMode="numeric"
            placeholder="5000"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
          />
        </div>
      </div>
      <Button onClick={handleApply}>Apply Filters</Button>
    </div>
  )
}

export default Filters
