import Hero from './components/Hero'
import Marquee from './components/Marquee'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import WhatIDo from './components/WhatIDo'
import Work from './components/Work'
import Contact from './components/Contact'
import ScrollToTop from './components/ScrollToTop'
import CustomCursor from './components/CustomCursor'
import './App.css'

function App() {
  return (
    <>
      <CustomCursor />
      <Hero />
      <Marquee />
      <About />
      <Skills />
      <Experience />
      <WhatIDo />
      <Work />
      <Contact />
      <ScrollToTop />
    </>
  )
}

export default App
