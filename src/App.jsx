import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { SearchProvider } from './context/SearchContext'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import ProductDetails from './pages/ProductDetails'
import Menu from './pages/Menu'


function Cart() {
  return <div className="container" style={{ paddingTop: '2rem' }}><h1>Cart</h1></div>
}

function Profile() {
  return <div className="container" style={{ paddingTop: '2rem' }}><h1>Profile</h1></div>
}

function App() {
  return (
    <SearchProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/profile" element={<Profile />} />
          </Route>
          <Route path="/product/:id" element={<ProductDetails />} />
        </Routes>
      </BrowserRouter>
    </SearchProvider>
  )
}

export default App
