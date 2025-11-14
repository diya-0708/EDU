import React from 'react';
import './About.css'
import about_img from '../../assets/about.png'
import play_icon from '../../assets/play-icon.png'

const About = ({setPlayState}) => {
  return (
    <div className='about'>
    <div className='about-left'>
      <img src={about_img} alt='' className='about-img' />
      <img src={play_icon} alt='' className='play-icon' onClick={()=>{setPlayState(true)}}/>
    </div>
    <div className='about-right'>
    <h3>ABOUT UNIVERSITY</h3>
    <h2>Nurturing Tomorrow's Leaders Today</h2>

     <p>Established in 1890, the University of Excellence offers world-class education,
      cutting-edge research opportunities, and a diverse campus environment promoting 
      </p>

      <p>With top-ranked faculty, the university supports global learning, student success,
       and community engagement through rigorous programs in science, 
       </p>
       
       <p>Modern facilities, international collaborations, and comprehensive student services
        ensure a vibrant educational experience that empowers learners to become future leaders</p>
    </div>
    </div>
  );
}

export default About;
