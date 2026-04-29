import css from './Header.module.scss'
import logo from '/logo.svg'
import { icons } from '../../assets/icons'

const Header = ({ category, setCategory, pageType, setPageType, cart }) => {
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0)

  return (
    <header>
      <div className={css.headerBody}>
        <div className={css.logoNav}>
          <img
            src={logo}
            alt="logo"
            className={css.logo}
            onClick={() => {
              setCategory('tv')
              setPageType('listing')
            }}
          />
          <nav>
            <ul>
              <li>
                <button
                  onClick={() => {
                    setCategory('tv')
                    setPageType('listing')
                  }}
                  className={constructClassname('tv', category, pageType)}
                >
                  TV
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setCategory('phone')
                    setPageType('listing')
                  }}
                  className={constructClassname('phone', category, pageType)}
                >
                  Phone
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setCategory('laptop')
                    setPageType('listing')
                  }}
                  className={constructClassname('laptop', category, pageType)}
                >
                  Laptop
                </button>
              </li>
            </ul>
          </nav>
        </div>
        <ul>
          <li>
            <button
              className={css.icon}
              onClick={() => setPageType('cart')}
              style={{ position: 'relative' }}
            >
              {icons.cart()}
              {cartCount > 0 && (
                <span
                  style={{
                    position: 'absolute',
                    top: '-5px',
                    right: '-5px',
                    background: 'red',
                    color: 'white',
                    borderRadius: '50%',
                    padding: '2px 6px',
                    fontSize: '10px',
                  }}
                >
                  {cartCount}
                </span>
              )}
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
