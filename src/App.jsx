import Footer from './components/Footer/Footer'
import Header from './components/Header/Header'
import { CategoryContextProvider } from './context/category.ctx'
import Main from './pages/Main/Main'

export default function App() {
  return (
    <CategoryContextProvider>
      <div className="page">
        <Header />
        <Main />
        <Footer />
      </div>
    </CategoryContextProvider>
  )
}
