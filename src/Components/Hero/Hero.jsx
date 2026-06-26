import React from 'react'
import './Hero.css'
import AnchorLink from 'react-anchor-link-smooth-scroll'

const Hero = () => {
  return (
    <div id='home' className='hero'>
      <h1><span>I,am ayush ram tripathi,</span> frontend developer based in uttarakhand</h1>
      <p>i am complete my study in uttarakhand haridwar,in computer science field.</p>
      <div className="hero-action">
        <AnchorLink className="hero-connect anchor-link" offset={50} href="#portfolio">Explore My Work</AnchorLink>
        <AnchorLink className="hero-resume anchor-link" offset={50} href="#contact">Hire Me</AnchorLink>
      </div>

    </div>
  )
}

export default Hero