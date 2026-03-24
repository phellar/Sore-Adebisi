import { useState } from 'react'
import './App.css'
import Hero from './Components/Hero'
import Header from './Components/Header'
import About from './Components/About'
import TheArchive from './Components/TheArchive'
import Contact from './Components/Contact'
import Footer from './Components/Footer'

function App() {
  return (
    <>
      <Header />
      <main>
        <section id="hero">
          <Hero />
        </section>
        
        <section id="about">
          <About/>
        </section>
        
        <section id="archive">
          <TheArchive/>
        </section>
        
        <section id="contact">
          <Contact/>
        </section>
      </main>
      <Footer/>
    </>
  )
}

export default App