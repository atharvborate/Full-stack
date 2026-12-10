import React from 'react'
import Banner from '../../components/banner/Banner'
import Navbar from '../../components/navbar/Navbar'
import Hero from '../../components/hero/Hero'
import Product from '../../components/products/Product'
import { Categories } from '../../components/categories/Categories'
import Counter from '../../components/counter/Counter'
import About from '../about/about'
import Contact from '../contact/Contact'


const Home = () => {
  return (
    <>
      <Banner />
      <Counter/>
      <Navbar />
      <Hero />
      <Categories />
      <Product />
      <About/>
      <Contact/>
    </>
  )
}

export default Home