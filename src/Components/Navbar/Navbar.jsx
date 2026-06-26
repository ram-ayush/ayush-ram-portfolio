import React from 'react'
import './Navbar.css'
import logo from '../../assets/logo.svg'
import AnchorLink from 'react-anchor-link-smooth-scroll'

const Navbar = () => {
  return (
    <div className='navbar'>
      <img src={logo} alt='' />
      <ul className='nav-menu'>
        <li><AnchorLink className='anchor-link' href='#home'>Home</AnchorLink></li>
        <li><AnchorLink className='anchor-link' offset={50} href='#about'>About me</AnchorLink></li>
        <li><AnchorLink className='anchor-link' offset={50} href='#services'>Services</AnchorLink></li>
        <li><AnchorLink className='anchor-link' offset={50} href='#portfolio'>Portfolio</AnchorLink></li>
        <li><AnchorLink className='anchor-link' offset={50} href='#contact'>Contact</AnchorLink></li>

      </ul>
      <div className='nav-connect'><AnchorLink className='anchor-link' offset={50} href='#contact'>Connect with me</AnchorLink></div>

    </div>
  )
}

export default Navbar