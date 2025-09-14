import { BrowserRouter, Routes, Route } from "react-router-dom";
import Hero from "./pages/Hero";
import Login from "./pages/Login";
import AuthContext from "./context/AuthContext";
import Dashboard from "./pages/Dashboard";
import './App.css'

function App() {

  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path="/context" element={<AuthContext/>} />
        <Route path="/" element={<Hero/>} />
        <Route path="/login" element={<Login/>} />
        <Route path="/dashboard" element={<Dashboard/>} />
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
