import css from './Select.module.scss'

/** label: string; options: string[]; direction: "row" | "column" */
export const Select = ({ label, options, direction = 'column' }) => {
  return (
    <div className={constructClassname(direction)}>
      <label>{label}</label>
      <select>
        {options.map((el, i) => (
          <option key={el + i}>{el}</option>
        ))}
      </select>
    </div>
  )
}

const constructClassname = (direction) => {
  if (direction === 'row') {
    return css.select + ' ' + css.row
  }
  return css.select
}
