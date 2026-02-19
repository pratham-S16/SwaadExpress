import React from 'react'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Affiliation } from './components/Affiliation'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'

export default function home() {
  return (
     <div className="min-h-screen bg-white">
      <Navbar/>
      <Hero/>
      <About/>
      <Affiliation/>
      <Contact />
      <Footer />
    </div>
  )
}
