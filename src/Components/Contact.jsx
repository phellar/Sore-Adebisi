import React, { useEffect, useRef } from "react";
import "./Contact.css";
import SoreSide from "../assets/sore-backview.png";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const contactRef = useRef(null);
  const formRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: contactRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      tl.from(formRef.current, {
        x: -100,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
      }).from(
        imgRef.current,
        {
          x: 100,
          opacity: 0,
          duration: 1.2,
          ease: "power3.out",
        },
        "-=0.8"
      );
    }, contactRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <section className="contact-section" ref={contactRef}>
        <div className="container">
          <div className="contact">
            <div ref={formRef}>
              <div className="heading">
                <h1>Thinking of Starting a Collab ?</h1>
                <p>
                  For Collaboration, Ideas, and Creative projects, feel free to
                  get in touch.
                </p>
              </div>

              <div className="form">
                <div className="form-group">
                  <input
                    type="text"
                    name="name"
                    id="name"
                    placeholder="Full Name"
                  />
                  <input
                    type="email"
                    name="email"
                    id="email"
                    placeholder="Email Address"
                  />
                </div>
                <textarea
                  name="message"
                  id="message"
                  placeholder="Message"
                  rows="5"
                ></textarea>
              </div>
              <button type="submit" className="sec-btn">
                Send Message
              </button>
            </div>
            <img 
              ref={imgRef}
              src={SoreSide} 
              alt="Sore Adebisi" 
              className="sore-contact"
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;