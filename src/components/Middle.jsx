import React from 'react'
import Selling from './Selling'
import { section } from 'framer-motion/client'
import Review from './Review'
import BestPlants from './BestPlants'
import Footer from './Footer'

function Middle() {
  return (
    <section className="bg-[#1B2316]">
      <Selling/>
      <Review/>
      <BestPlants/>
      <Footer/>
    </section>
  )
}

export default Middle