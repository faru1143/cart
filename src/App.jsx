import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './Navbar'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Items from './Items'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
      <Routes>
<Route path='/abc' element={<Navbar/>}></Route>
<Route path='/' element={<Items/>}></Route>
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
