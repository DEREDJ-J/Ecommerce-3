import { Select } from '../Select/Select'
import css from './Products.module.scss'
import { products } from '../../data/products'
import { Button } from '../Button/Button'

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
  const { id, category, brand, model, price, images, isSpecialOffer } = product

  const normalizedPrice = normalizePrice(price)

  return (
    <li>
      <div>
        <span className={css.brand}>{brand}</span>
        <h5>{model}</h5>
      </div>
      <div>
        <span className={css.price}>{normalizedPrice}</span>
        <Button>Add to cart</Button>
      </div>
    </li>
  )
}

function normalizePrice(price) {
  if (price == null || price === '') {
    return ''
  }
  const num = typeof price === 'number' ? price : Number(String(price).replace(/,/g, '').trim())
  if (!Number.isFinite(num) || num < 0) {
    return ''
  }
  const whole = Math.floor(num)
  const withCommas = String(whole).replace(/\B(?=(\d{3})+(?!\d))/g, ',')
  return `$${withCommas}`
}

export default Products
