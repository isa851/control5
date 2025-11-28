import {BrowserRouter, Route, Routes} from "react-router-dom"
import About from "./about/About"
import HomePage from "./homePage/HomePage"
import Header from "./header/Header"

function App() {

  return (
    <BrowserRouter>
      <Header/>
      <Routes>
        <Route path="/" element={<HomePage/>} />
        <Route path="/about" element={<About/>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
