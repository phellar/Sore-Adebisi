import React, { useEffect, useRef } from 'react';
import HeroImg from '../assets/Group 5.png';
import './Hero.css';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';

const Hero = () => {
  const heroRef = useRef(null);
  const imgRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.from(imgRef.current, {
        x: 100,
        rotation: 10,
        opacity: 0,
        duration: 1.8,
      })
     
      .from(".hero-title", {
        y: 100,
        skewY: 7,
        opacity: 0,
        duration: 1.2,
      }, "-=1.2")
      .from(".hero-text", {
        y: 30,
        opacity: 0,
        duration: 1,
      }, "-=0.8")
      .from(".pry-btn", {
        scale: 0.8,
        opacity: 0,
        duration: 0.8,
      }, "-=0.6");

    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    
    const moveX = (clientX / innerWidth - 0.5) * 40;
    const moveY = (clientY / innerHeight - 0.5) * 40;

    gsap.to(imgRef.current, {
      x: moveX,
      y: moveY,
      rotation: moveX * 0.05, 
      duration: 1,
      ease: "power2.out"
    });

    gsap.to(contentRef.current, {
      x: -moveX * 0.5, 
      y: -moveY * 0.5,
      duration: 1,
      ease: "power2.out"
    });
  };

  return (
    <section 
      className='hero-section' 
      ref={heroRef}
      onMouseMove={handleMouseMove}
    >
      <div className="container">
        <div className="hero-box">
          
          <div className="content" ref={contentRef}>
            <h1 className="hero-title">
              Sore <br/> Adebisi
            </h1>

            <p className="hero-text">
              Hi, I'm Sore Adebisi, A multidisciplinary artist and creative
              director shaping visual culture through art, design and storytelling.
            </p>

            <div className="pry-btn">
              <a href="#archive" className='hero-link'>See my Archive</a>
              <div className="icon-box"><ArrowRight /></div>
            </div>
          </div>

          <div className="image-container">
            <img 
              ref={imgRef}
              src={HeroImg} 
              alt="Hero" 
              className="hero-img" 
            />
            <p className="img-caption">Creative Director | Visual Artist | Acrylic Painter</p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;