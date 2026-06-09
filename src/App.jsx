import { useState } from "react";
import Logo from "./logo";
import Home from "./home";
import About from "./about";
import Contact from "./contact";

function App() {
  const [page, setPage] = useState('home')

  return (
    <div>
      <Logo />
      <button onClick={() => setPage('home')}>Home</button>
      <button onClick={() => setPage('about')}>About</button>
      <button onClick={() => setPage('contact')}>Contact</button>
      <button onClick={() => setPage('logo')}>Logo</button>

      {page === 'home' && <Home />}
      {page === 'about' && <About />}
      {page === 'contact' && <Contact />}
      {page === 'logo' && <Logo />}
    </div>
  )
}

export default App

