import React, { useEffect, useRef } from "react";
import "./About.css";
import AboutImage from "../assets/sore-personal.jpeg";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Aboout = () => {
  const aboutRef = useRef(null);
  const imgRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: aboutRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      tl.from(imgRef.current, {
        x: -100,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
      }).from(
        textRef.current,
        {
          x: 100,
          opacity: 0,
          duration: 1.2,
          ease: "power3.out",
        },
        "-=0.8"
      );
    }, aboutRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <section className="about-section" ref={aboutRef}>
        <div className="container">
          <div className="about">
            <img 
              ref={imgRef} 
              src={AboutImage} 
              alt="sORE ADEBISI" 
            />
            <div className="about-content" ref={textRef}>
              <h1>
                Painting the <br /> Sound of a <br /> Generation
              </h1>
              <p>
                From iconic cover art to immerse digital worlds, Sore Adebisi
                bridges the gap between fine art and global afrobeat movement.
                Visualizing the soul of the culture. One masterpiece at a time.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Aboout;