import { icons } from '../../assets/icons'
import css from './SpecialDeal.module.scss'

const SpecialDeal = () => {
  return (
    <div className={css.specialDeal}>
      <div>
        <i>{icons.clock()}</i>
        <h4>Special Deal!</h4>
      </div>

      <p>Register now to unlock exclusive offers and discounts</p>
      <p>
        Offer expires in:<strong>0:53:50</strong>
      </p>
      <i className={css.cross}>{icons.cross()}</i>
    </div>
  )
}

export default SpecialDeal
