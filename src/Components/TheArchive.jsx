import React, { useEffect, useRef } from 'react'
import './TheArchive.css'
import Asake from '../assets/asake.jpeg'
import SuperEagle from '../assets/super-eagle.jpeg'
import SincerlyBenson from '../assets/since-benson.png'
import Bnxn from '../assets/new-buju.jpeg'
import Sim from '../assets/sim.jpeg'
import Twe from '../assets/twe.jpeg'
import BnxnFav from '../assets/bnxn-fav.jpeg'
import Artist from '../assets/artist.jpeg'
import Lenu from '../assets/lenu.jpeg'
import Rema from '../assets/rema.JPG'
import Taves from '../assets/taves.png'
import Captain from '../assets/captain.png'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger);

const TheArchive = () => {
  const archiveRef = useRef(null);
  const watermarkRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      
      // Text Reveal 
      gsap.from(".archive-content h1, .archive-content p", {
        scrollTrigger: {
          trigger: ".archive-content",
          start: "top 80%",
        },
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out"
      });

      // Watermark movement 
      gsap.to(watermarkRef.current, {
        scrollTrigger: {
          trigger: archiveRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 2,
        },
        y: -100, 
        ease: "none"
      });

      // Entry animation for all images
      gsap.from(".archive-box img", {
        scrollTrigger: {
          trigger: ".archive-box",
          start: "top 70%",
        },
        y: 100,
        opacity: 0,
        duration: 1.5,
        stagger: 0.1,
        ease: "power4.out"
      });

    }, archiveRef);

    return () => ctx.revert();
  }, []);

  // Hover Interaction: 3D Tilt Effect
  const handleMouseMove = (e) => {
    const img = e.currentTarget;
    const rect = img.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (y - centerY) / 10;
    const rotateY = (centerX - x) / 10;

    gsap.to(img, {
      rotateX: rotateX,
      rotateY: rotateY,
      scale: 1.05,
      duration: 0.5,
      ease: "power2.out"
    });
  };

  const handleMouseLeave = (e) => {
    gsap.to(e.currentTarget, {
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      duration: 0.8,
      ease: "elastic.out(1, 0.3)"
    });
  };

  return (
    <section className='The-archive' ref={archiveRef}>
      <div className="container">
        <div className="archive-box">
          <div className="archive-content">
            <h1>My <br/> Archive</h1>
            <p>My archive of Ideas, Collaboration and Storytelling through visuals.</p>
            
            <div className="first-archive">
            <img src={SincerlyBenson} alt="SincerlyBenson" onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} />
            <img src={Captain} alt="rema" onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} />
            </div>

            <div className="first-archive">
              <img src={Twe} alt="Twe" onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} />
              <img src={Artist} alt="Artist" onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} />
            </div>

            <div className="first-archive">
              <img src={Sim} alt="Artist" onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} />
              <img src={Taves} alt="BnxnFav" onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} />
            </div>
            
            <div className="first-archive">
              <img src={Rema} alt="Artist" onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} />
              <img src={Rema} alt="BnxnFav" onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} />
            </div>
          </div>

          <h2 className='watermark' ref={watermarkRef}> Sore Adebisi </h2>

          <div className="archive-second-image">
            <img src={Asake} alt="Asake" onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} />
            <img src={SuperEagle} alt="SuperEagle" onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} />
            <img src={Bnxn} alt="Bnxn" onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} />
            <img src={BnxnFav} alt="Bnxn" onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} />
          </div>
        </div>
      </div>
    </section>
  )
}

export default TheArchive
