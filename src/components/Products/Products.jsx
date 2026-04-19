import { useState } from 'react'

import { Select } from '../Select/Select'
import css from './Products.module.scss'
import { products } from '../../data/products'
import { CountingButton } from '../Button/Button'
import { formatPrice } from '../../utils/format'
import { ImageSlider } from '../Slider/Slider'

import { useCategory } from '../../context/category.ctx'

const Products = () => {
  return (
    <div className={css.products}>
      <Info />
      <ListProducts />
    </div>
  )
}

const Info = () => {
  const { category } = useCategory()

  const filteredProductsAmount = products.filter((el) => el.category === category).length

  return (
    <div className={css.info}>
      <span>{filteredProductsAmount} products</span>
      <Select direction="row" label={'Sort by:'} options={['', 'By brand', 'By price']} />
    </div>
  )
}

const ListProducts = () => {
  const { category } = useCategory()

  return (
    <ul className={css.listProducts}>
      {products
        .filter((product) => product.category === category)
        .map((product) => {
          return <ProductCard key={product.id} product={product} />
        })}
    </ul>
  )
}

const ProductCard = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false)
  const { brand, model, price, images, isSpecialOffer } = product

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
          <span className={css.brand}>
            {brand} {images.length}
          </span>
          <h5>{model}</h5>
        </div>
        <div className={css.cardSection}>
          <span className={css.price}>{normalizedPrice}</span>
          <CountingButton>Add to cart</CountingButton>
        </div>
      </div>
    </li>
  )
}

export default Products
