import Footer from './components/Footer/Footer'
import Header from './components/Header/Header'
import Content from './components/Content/Content'
import { CategoryContextProvider, useCategory } from './context/category.ctx'

const AppContainer = () => {
  const { category, setCategory, pageType, setPageType, cart, setCart } = useCategory()

  return (
    <div className="page">
      <Header
        category={category}
        setCategory={setCategory}
        pageType={pageType}
        setPageType={setPageType}
        cart={cart}
      />
      <Content
        pageType={pageType}
        setPageType={setPageType}
        category={category}
        setCategory={setCategory}
        cart={cart}
        setCart={setCart}
      />
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <CategoryContextProvider>
      <AppContainer />
    </CategoryContextProvider>
  )
}
