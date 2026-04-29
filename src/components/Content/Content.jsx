import React from 'react'
import Main from '../../pages/Main/Main'
import Cart from '../../pages/Cart/Cart'

const Content = ({ pageType, setPageType, category, setCategory, cart, setCart }) => {
  if (pageType === 'cart') {
    return (
      <Cart
        cart={cart}
        setCart={setCart}
        setPageType={setPageType}
        setCategory={setCategory}
      />
    )
  }

  return (
    <Main
      category={category}
      setCategory={setCategory}
      cart={cart}
      setCart={setCart}
    />
  )
}

export default Content
