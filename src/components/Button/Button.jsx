import { useState } from 'react'
import css from './Button.module.scss'

/** appearance = 1 | 2 */
const Button = ({ children, onClick, appearance = 1 }) => {
  return (
    <button onClick={onClick} className={constructClassname(appearance)}>
      {children}
    </button>
  )
}

const constructClassname = (appearance) => {
  if (appearance === 1) {
    return `${css.button} ${css.appearance1}`
  } else {
    return `${css.button} ${css.appearance2}`
  }
}

const CountingButton = ({ children }) => {
  const [count, setCount] = useState(0)

  if (count === 0) {
    return <Button onClick={() => setCount((prev) => ++prev)}>{children}</Button>
  }

  return (
    <div className={css.countingButton}>
      <Button onClick={() => setCount((prev) => --prev)} appearance={2}>
        –
      </Button>
      <span>{count} in cart</span>
      <Button onClick={() => setCount((prev) => ++prev)} appearance={1}>
        +
      </Button>
    </div>
  )
}

export { Button, CountingButton }
