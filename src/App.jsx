import { useState } from 'react'
import Navbar from './Components/Navbar'
import './App.css'
import VideoSec from './Components/VideoSec'
import Hero from './Components/Hero'
import Features from './Components/Features'
import Workflow from './Components/Workflow'
import Pricing from './Components/Pricing'
import Testimonial from './Components/Testimonial'
import Footer from './Components/Footer'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
  <Navbar/>
  <VideoSec/>
  <Hero/>
  <Features/>
  <Workflow/>
<Pricing/>
<Testimonial/>
<Footer/>
    </>
  )
}

export default App
