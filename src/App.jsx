import React,{useState} from 'react'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import Programs from './components/programs/Programs'
import Title from './components/Title/Title'
import About from './components/About/About'
import Campus from './components/campus/Campus'
import Testimonials from './components/Testimonials/Testimonials'
import Contact from './components/contact/Contact'
import Footer from './components/footer/Footer'
import Videoplayer from './components/videoPlayer/Videoplayer'



const App = () => {

  const [playstate, setplaystate] = useState(false)
  return (
    <div>
      <Navbar/>
      <Hero/>
      <div className="container">
        <Title  subTitle="our PROGRAM" title='What We Offer' />
        <Programs/>
        <About setplaystate={setplaystate} />
        <Title  subTitle="Gallery" title='Campus Photos' />
        <Campus/>
          <Title  subTitle="Testimonials" title='What Student Says' />
          <Testimonials/>
          <Title  subTitle="Contact Us" title='Get in Touch' />
          <Contact/>
          <Footer/>
      </div>
      <Videoplayer playstate={playstate} setplaystate={setplaystate}/>
    </div>
  )
}

export default App
