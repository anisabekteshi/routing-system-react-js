import { useState } from 'react'
import './App.css'
import { Route , Routes} from 'react-router-dom'
import About from './pages/About'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'
import Layout from './components/Layout'
import Home from './pages/Home'

function App() {


  return (
    <>
      <Layout>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/about' element={<About/>}/>
          <Route path='/contact' element={<Contact/>}/>
          <Route path='/notfound' element={<NotFound/>}/>
        </Routes>
        </Layout>  
    </>
  )
}

export default App
