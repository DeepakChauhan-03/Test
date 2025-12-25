import React from 'react'
import Aside from './Aside'
import Products from './Products'

const Home = () => {
  return (
    <div className='flex h-full w-screen'>
      <Aside />
      <Products />
    </div>
  )
}

export default Home
