import css from './Button.module.scss'

const Button = ({ children }) => {
  return <button className={css.button}>{children}</button>
}

export { Button }
