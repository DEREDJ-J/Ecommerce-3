import css from './Filters.module.scss'

const Filters = () => {
  return (
    <div aria-label="filters" className={css.filters}>
      <h4>Filters</h4>
      <div className={css.brand}>
        <label>Brand</label>
        <select>
          <option>Не</option>
          <option>Бренд 1</option>
          <option>Бренд 2</option>
        </select>
      </div>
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
