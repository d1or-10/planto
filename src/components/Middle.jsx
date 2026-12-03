import React from 'react'
import Selling from './Selling'
import { section } from 'framer-motion/client'
import Review from './Review'

function Middle() {
  return (
    <section className="bg-[#1B2316]">
      <Selling/>
      <Review/>

    </section>
  )
}

export default Middle