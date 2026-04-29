import Filters from '../../components/Filters/Filters'
import Products from '../../components/Products/Products'
import SpecialDeal from '../../components/SpecialDeal/SpecialDeal'
import './Main.module.scss'

const Main = ({ category, setCategory, cart, setCart }) => {
  return (
    <main>
      <aside>
        <Filters category={category} setCategory={setCategory} />
        <SpecialDeal />
      </aside>
      <section>
        <Products category={category} cart={cart} setCart={setCart} />
      </section>
    </main>
  )
}

export default Main
