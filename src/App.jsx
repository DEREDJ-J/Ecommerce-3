import Header from './components/Header/Header'
import { CategoryContextProvider } from './context/category.ctx'
import Main from './pages/Main/Main'

export default function App() {
  return (
    <CategoryContextProvider>
      <div>
        <Header />
        <Main />
      </div>
    </CategoryContextProvider>
  )
}
