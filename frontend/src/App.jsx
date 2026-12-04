import {BrowserRouter, Route, Routes} from "react-router-dom"
import './App.css'
import Login from "./pages/login"
import Register from "./pages/register"

function App() {
  

  return (
    <BrowserRouter>
    <Routes>
      <Route path="/Login" element={<Login/>}/>
      <Route path="/" element={<Register/>}/>
    </Routes>
    </BrowserRouter>
  )
}

export default App
