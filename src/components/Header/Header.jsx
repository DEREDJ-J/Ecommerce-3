import css from './Header.module.scss'
import logo from '/logo.svg'
import { icons } from '../../assets/icons'

const Header = () => {
  return (
    <header>
      <div className={css.headerBody}>
        <div className={css.logoNav}>
          <img src={logo} alt="logo" className={css.logo} />
          <nav>
            <ul>
              <li>
                <a href="#" className={css.link + ' ' + css.active}>
                  TV
                </a>
              </li>
              <li>
                <a href="#" className={css.link}>
                  Phone
                </a>
              </li>
              <li>
                <a href="#" className={css.link}>
                  Laptop
                </a>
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

export default Header
