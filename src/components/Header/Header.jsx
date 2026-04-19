import css from './Header.module.scss'
import logo from '/logo.svg'
import { icons } from '../../assets/icons'

import { useCategory } from '../../context/category.ctx'

const Header = () => {
  const { category, setCategory } = useCategory()

  return (
    <header>
      <div className={css.headerBody}>
        <div className={css.logoNav}>
          <img src={logo} alt="logo" className={css.logo} />
          <nav>
            <ul>
              <li>
                <button
                  onClick={() => setCategory('tv')}
                  className={constructClassname('tv', category)}
                >
                  TV
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCategory('phone')}
                  className={constructClassname('phone', category)}
                >
                  Phone
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCategory('laptop')}
                  className={constructClassname('laptop', category)}
                >
                  Laptop
                </button>
              </li>
            </ul>
          </nav>
        </div>
        <ul>
          <li>
            <button className={css.icon}>{icons.cart()}</button>
          </li>
          <li>
            <button className={css.icon}>{icons.profile()}</button>
          </li>
        </ul>
      </div>
    </header>
  )
}

const constructClassname = (category, state) => {
  if (category === state) {
    return `${css.button} ${css.active}`
  }
  return css.button
}

export default Header
