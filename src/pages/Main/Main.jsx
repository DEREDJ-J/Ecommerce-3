import Filters from '../../components/Filters/Filters'
import Products from '../../components/Products/Products'
import SpecialDeal from '../../components/SpecialDeal/SpecialDeal'
import './Main.module.scss'

const Main = () => {
  return (
    <main>
      <aside>
        <Filters />
        <SpecialDeal />
      </aside>
      <section>
        <Products />
      </section>
    </main>
  )
}

export default Main
