import Filters from '../../components/Filters/Filters'
import Products from '../../components/Products/Products'
import './Main.module.scss'

const Main = () => {
  return (
    <main>
      <aside>
        <Filters />
      </aside>
      <section>
        <Products />
      </section>
    </main>
  )
}

export default Main
