import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css'
import Counter from './components/counter/Counter'
import Home from './pages/home/Home'
import About from "./pages/about/about";
import Contact from "./pages/contact/Contact";

function App() {

  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/about" element={<About/>} />
      <Route path="/contact" element={<Contact/>}/>
    </Routes>
    </BrowserRouter>
  )
}

export default App
