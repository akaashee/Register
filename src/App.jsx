import { Routes, Route } from 'react-router-dom'
import Register from './register/Register'
import Login from './register/Login'
import Home from './register/Home'

function App() {
  return (
    <Routes>
      <Route path='/' Component={Register}/>
      <Route path='/Login' Component={Login}/>
      <Route path='/Home' Component={Home} />
    </Routes>
  )
}

export default App
