import React from 'react'
import Navbar from '../../components/navbar/Navbar'
import Hero from '../../components/hero/Hero'
import Products from '../../components/products/Products'
import Banner from '../../components/banner/Banner'
import Categories from '../../components/categories/Categories'
import Footer from '../../components/footer/Footer'

const Home = () => {
  return (
  <>
  <Banner />
  <Navbar />
  <Hero/>
  <Categories/>
  <Products />
  <br/><br/>
  <Footer/>
  </>
  )
}

export default Home