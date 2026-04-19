import css from './Button.module.scss'

/** appearance = 1 | 2 */
const Button = ({ children, appearance = 1 }) => {
  return <button className={constructClassname(appearance)}>{children}</button>
}

const constructClassname = (appearance) => {
  if (appearance === 1) {
    return `${css.button} ${css.appearance1}`
  } else {
    return `${css.button} ${css.appearance2}`
  }
}

const CountingButton = ({ children }) => {
  return
}

export { Button }
