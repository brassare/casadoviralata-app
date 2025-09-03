import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Error from './routes/Error'
import Adocao from './routes/Adocao'
import Home from './routes/Home'
import ListarPet from './routes/ListarPet'
import Login from './routes/Login'
import Nav from './components/Nav'
import Footer from './components/Footer'



function App() {

  return (
    <BrowserRouter>
      <Nav />
      <main>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/login' element={<Login />} />
          <Route path='/adocao' element={<Adocao />} />
          <Route path='/listarpet' element={<ListarPet />} />
          <Route path='/editarpet/:id' element={<Adocao />} />
          <Route path='*' element={<Error />} />

        </Routes>
      </main>
      <Footer />


    </BrowserRouter >
  )
}

export default App
