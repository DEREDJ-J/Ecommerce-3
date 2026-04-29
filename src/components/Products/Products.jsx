import { useState, useMemo } from 'react'
import { Select } from '../Select/Select'
import css from './Products.module.scss'
import { products } from '../../data/products'
import { Button } from '../Button/Button'
import { formatPrice } from '../../utils/format'
import { ImageSlider } from '../Slider/Slider'

const Products = ({ category, cart, setCart, filters }) => {
  const [sortOrder, setSortOrder] = useState('Price: Low to High')

  // Основная логика фильтрации и сортировки
  const filteredAndSortedProducts = useMemo(() => {
    let result = products.filter((p) => p.category === category)

    if (filters) {
      // Фильтр по бренду
      if (filters.brand !== 'All Brands') {
        result = result.filter((p) => p.brand === filters.brand)
      }
      // Фильтр по цене
      result = result.filter(
        (p) => p.price >= filters.minPrice && p.price <= filters.maxPrice
      )
    }

    // Сортировка
    if (sortOrder === 'Price: Low to High') {
      result.sort((a, b) => a.price - b.price)
    } else if (sortOrder === 'Price: High to Low') {
      result.sort((a, b) => b.price - a.price)
    }

    return result
  }, [category, filters, sortOrder])

  return (
    <div className={css.products}>
      <div className={css.info}>
        <span>{filteredAndSortedProducts.length} products</span>
        <Select
          direction="row"
          label={'Sort by:'}
          options={['Price: Low to High', 'Price: High to Low']}
          value={sortOrder}
          onChange={setSortOrder}
        />
      </div>
      <ul className={css.listProducts}>
        {filteredAndSortedProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            cart={cart}
            setCart={setCart}
          />
        ))}
      </ul>
    </div>
  )
}

const ProductCard = ({ product, cart, setCart }) => {
  const [isHovered, setIsHovered] = useState(false)
  const { id, brand, model, price, images, isSpecialOffer } = product

  const cartItem = cart.find((item) => item.id === id)
  const count = cartItem ? cartItem.quantity : 0

  const handleAdd = () => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === id)
      if (existing) {
        return prev.map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + 1 } : item
        )
      }
      return [...prev, { ...product, quantity: 1 }]
    })
  }

  const handleRemove = () => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === id)
      if (existing.quantity > 1) {
        return prev.map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
      }
      return prev.filter((item) => item.id !== id)
    })
  }

  const normalizedPrice = formatPrice(price)

  return (
    <li onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
      <ImageSlider
        isSpecialOffer={isSpecialOffer}
        isHovered={isHovered}
        setIsHovered={setIsHovered}
        images={images}
      />
      <div className={css.cardContentWrapper}>
        <div className={css.cardSection}>
          <span className={css.brand}>{brand}</span>
          <h5>{model}</h5>
        </div>
        <div className={css.cardSection}>
          <span className={css.price}>{normalizedPrice}</span>
          {count === 0 ? (
            <Button onClick={handleAdd}>Add to cart</Button>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Button onClick={handleRemove} appearance={2}>
                –
              </Button>
              <span>{count} in cart</span>
              <Button onClick={handleAdd} appearance={1}>
                +
              </Button>
            </div>
          )}
        </div>
      </div>
    </li>
  )
}

export default Products
