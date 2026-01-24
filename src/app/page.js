import React from 'react'
import Hero from './components/Hero'
import Newsletter from './components/Newsletter'
import Projects from './components/Projects'
import Blogs from './components/Blogs'

const Home = () => {
  return (
    <>
      <Hero />
      <Projects />
      <Blogs />
      <Newsletter />
    </>
  )
}

export default Home