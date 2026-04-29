import React from 'react'
import Main from '../../pages/Main/Main'
import Cart from '../../pages/Cart/Cart'

const Content = ({ pageType }) => {
  if (pageType === 'cart') {
    return <Cart />
  }

  return <Main />
}

export default Content
