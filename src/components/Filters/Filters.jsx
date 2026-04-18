import { Select } from '../Select/Select'
import css from './Filters.module.scss'

const Filters = () => {
  return (
    <div aria-label="filters" className={css.filters}>
      <h4>Filters</h4>
      <Select label={'Brand'} options={['Не', 'Бренд 1', 'Бренд 2']} />
      <div className={css.priceRange}>
        <label>Price Range</label>
        <div>
          <input type="text" inputMode="numeric" placeholder="0" />
          <input type="text" inputMode="numeric" placeholder="5000" />
        </div>
      </div>
      <button>Apply Filters</button>
    </div>
  )
}

export default Filters
