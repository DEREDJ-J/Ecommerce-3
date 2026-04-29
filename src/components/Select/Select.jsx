import css from './Select.module.scss'

/** label: string; options: string[]; direction: "row" | "column"; value: string; onChange: (val: string) => void */
export const Select = ({ label, options, direction = 'column', value, onChange }) => {
  return (
    <div className={constructClassname(direction)}>
      <label>{label}</label>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((el, i) => (
          <option key={el + i} value={el}>
            {el}
          </option>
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
