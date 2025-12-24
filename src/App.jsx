import React from 'react'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Skills from './components/Skills'
import ToggleCardView from './components/ToggleCardView'
import SearchProducts from './components/SearchProducts'
import ProductsPage from './components/ProductsPage'
import Footer from './components/Footer'

const App = () => {
  return (
      <div>
        <Navbar />
        <Home />
        <Skills />
        <ToggleCardView />
        <SearchProducts />
        <ProductsPage />
        <Footer />
      </div>
  )
}

export default App
