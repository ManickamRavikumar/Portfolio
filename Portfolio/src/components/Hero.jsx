import React from 'react'
import HeroImg from '../assets/hero.jpg';
import {   AiOutlineLinkedin ,AiFillGithub} from "react-icons/ai";

function Hero() {
  const config  = {
        subtitle: 'Im a Full-stack developer and Designer',
        social: {
            github: 'https://github.com/ManickamRavikumar/MY-FSD-FE-1',
            linkedin: 'https://www.linkedin.com/in/manickam-ravi-2b13a4370/'
        }
    }
  return (
    <section className='flex flex-col md:flex-row px-5 py-32 bg-primary justify-center bg-gradient-to-r from-indigo-500 from-10% via-sky-500 via-30% to-emerald-500 to-90% ...'>
       <div className='md:w-1/2 flex flex-col'>
            <h1 className='  text-5xl font-hero-font'>Hi, <br/> Im <span className='text-black'>Manickam</span>  
                <p className='text-2xl'>{config.subtitle}</p>
            </h1>
            <div className='flex py-10 justify-center '>
                <a href={config.social.github} className='pr-5 hover:text-white'><AiFillGithub size={40}/></a>
                <a href={config.social.linkedin} className='hover:text-white'><AiOutlineLinkedin size={40}/></a>
            </div>
       </div>
       <img className='md:w-1/3' src={HeroImg} />
    </section>
  )
}

export default Hero