import css from './Header.module.scss'
import logo from '/logo.svg'
import { icons } from '../../assets/icons'

const Header = ({ category, setCategory, pageType, setPageType, cart }) => {
  const handleCategoryClick = (newCategory) => {
    setCategory(newCategory)
    setPageType('listing')
  }

  const handleLogoClick = () => {
    setCategory('tv')
    setPageType('listing')
  }

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0)

  return (
    <header className={css.header}>
      <div className={css.headerBody}>
        <div className={css.logoNav}>
          <img
            src={logo}
            alt="logo"
            className={css.logo}
            onClick={handleLogoClick}
            style={{ cursor: 'pointer' }}
          />
          <nav>
            <ul>
              <li>
                <button
                  onClick={() => handleCategoryClick('tv')}
                  className={constructClassname('tv', category, pageType)}
                >
                  TV
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleCategoryClick('phone')}
                  className={constructClassname('phone', category, pageType)}
                >
                  Phone
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleCategoryClick('laptop')}
                  className={constructClassname('laptop', category, pageType)}
                >
                  Laptop
                </button>
              </li>
            </ul>
          </nav>
        </div>
        <ul className={css.actions}>
          <li>
            <button className={css.icon} onClick={() => setPageType('cart')}>
              {icons.cart()}
              {cartCount > 0 && <span className={css.badge}>{cartCount}</span>}
            </button>
          </li>
          <li>
            <button className={css.icon}>{icons.profile()}</button>
          </li>
        </ul>
      </div>
    </header>
  )
}

const constructClassname = (targetCategory, currentCategory, pageType) => {
  if (pageType === 'listing' && targetCategory === currentCategory) {
    return `${css.button} ${css.active}`
  }
  return css.button
}

export default Header
