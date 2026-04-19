import { useState } from 'react'

import { Select } from '../Select/Select'
import css from './Products.module.scss'
import { products } from '../../data/products'
import { Button, CountingButton } from '../Button/Button'
import { formatPrice } from '../../utils/format'
import { icons } from '../../assets/icons'

const Products = () => {
  return (
    <div className={css.products}>
      <Info />
      <ListProducts />
    </div>
  )
}

const Info = () => {
  return (
    <div className={css.info}>
      <span>8 products</span>
      <Select direction="row" label={'Sort by:'} options={['', 'По возрастанию', 'По убыванию']} />
    </div>
  )
}

const ListProducts = () => {
  return (
    <ul className={css.listProducts}>
      {products
        .filter((product) => product.category === 'tv')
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
  const firstImage = images[0]

  return (
    <li onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
      {isSpecialOffer && <SpecialOfferBar />}
      {isHovered && <LikeButton />}
      <img src={firstImage}></img>
      <div className={css.cardContentWrapper}>
        <div className={css.cardSection}>
          <span className={css.brand}>{brand}</span>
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

const SpecialOfferBar = () => {
  return <span className={css.specialOffer}>Special Offer</span>
}

const LikeButton = () => {
  const [isLiked, setIsLiked] = useState(false)

  return (
    <button onClick={() => setIsLiked((prev) => !prev)} className={constructClassname(isLiked)}>
      {icons.heart()}
    </button>
  )
}

const constructClassname = (isLiked) => {
  if (isLiked) {
    return css.likeButton + ' ' + css.isLiked
  }
  return css.likeButton
}

export default Products
