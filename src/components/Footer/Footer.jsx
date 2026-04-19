import css from './Footer.module.scss'
import { Button } from '../Button/Button'

const Footer = () => {
  const year = new Date().getFullYear()

  return (
    <footer>
      <div className={css.footerContent}>
        <div className={css.upperSide}>
          <LinksSection
            title="About"
            links={[
              { to: '#', text: 'About Us' },
              { to: '#', text: 'Careers' },
              { to: '#', text: 'Press' },
            ]}
          />
          <LinksSection
            title="Support"
            links={[
              { to: '#', text: 'Contact' },
              { to: '#', text: 'FAQ' },
              { to: '#', text: 'Shipping' },
            ]}
          />
          <LinksSection
            title="Legal"
            links={[
              { to: '#', text: 'Privacy Policy' },
              { to: '#', text: 'Terms of Service' },
              { to: '#', text: 'Returns' },
            ]}
          />
          <div className={css.newsletter}>
            <h5>Newsletter</h5>
            <label>Subscribe for exclusive deals</label>
            <div>
              <input placeholder="Email" type="email" />
              <Button>Subscribe</Button>
            </div>
          </div>
        </div>
        <div className={css.copyright}>
          <span>© {year} TechStore. All rights reserved.</span>
        </div>
      </div>
    </footer>
  )
}

const LinksSection = ({ title, links }) => {
  return (
    <div className={css.linkSection}>
      <h5>{title}</h5>
      <ul>
        {links.map((link, i) => (
          <li key={link + i.toString()}>
            <a href={link.to}>{link.text}</a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Footer
