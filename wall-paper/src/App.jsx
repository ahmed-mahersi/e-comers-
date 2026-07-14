import { Route, Routes } from 'react-router-dom'
import GymSupplies from './componet/GymSupplies'
import CreateGymSupplies from './componet/CreateGymSupplies'
import Navbar from './componet/Navbar'
import Footer from './componet/Footer'
import Title from './componet/Title'
import './App.css'

function App() {

  return (
    <>
      <Title />

      <Navbar />

      <Routes>
        <Route path='/' element={<GymSupplies />} />
        <Route path='/Create' element={<CreateGymSupplies />} />
      </Routes>

      <Footer />
    </>
  )
}

export default App