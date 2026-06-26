import React from 'react'
import './About.css'
import theme_pattern from '../../assets/theme_pattern.svg'
import profile_img from '../../assets/about.hihi.png'

const About = () => {
    return (
        <div id='about' className='about'>
            <div className="about-title">
                <h1>About me</h1>
                <img src={theme_pattern} alt="" />


            </div>
            <div className="about-sections">
                <div className="about-left">
                    <img src={profile_img} alt="" />
                </div>
                <div className="about-right">
                    <div className="about-para">
                        <p>Hi there! I’m ayush ram tripathi, a passionate bachelor of computer application frontend developer, graphic designer content writer in India. With over upcoming years of experience, I specialize in crafting engaging digital experiences through clean code and thoughtful design.</p>
                    </div>
                    <div className="about-skills">
                        <div className="about-skill"><p>HTML&CSS</p></div>
                        <div className="about-skill"><p>JAVA PROGRAMING</p></div>
                        <div className="about-skill"><p>PYTHON PROGRAMING</p></div>
                        <div className="about-skill"><p>JAVASCRIPT</p></div>
                        <div className="about-skill"><p>REACTJS</p></div>






                    </div>
                </div>

            </div>
            <div className="about-achivements">
                <div className="about-achivement">
                    <h1>fresher</h1>
                    <p>experience</p>
                </div>
                <hr />
                <div className="about-achivement">
                    <h1>2</h1>
                    <p>projects completed</p>
                </div>
                <hr />
                <div className="about-achivement">
                    <h1>0</h1>
                    <p>clients experience</p>
                </div>

            </div>
        </div>
    )
}

export default About