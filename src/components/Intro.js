import React, { useEffect, useRef, useState } from 'react';

import img from '../assets/images/shots/me/sa.jpg';
import img1 from '../assets/images/shots/me/plants.jpg';
import img2 from '../assets/images/shots/me/7.jpg';
import img3 from '../assets/images/shots/me/ne.jpg';
import img4 from '../assets/images/shots/me/2.jpg';
import img5 from '../assets/images/shots/me/dirt.jpg';
import img6 from '../assets/images/shots/me/5.jpg';
import img7 from '../assets/images/shots/me/3.jpg';

const images = [img, img1, img2, img3, img4, img5, img6, img7] ;

const FIRST_IMAGE_INTERVAL = 10000;
const IMAGE_INTERVAL = 15000;

const Intro = () => {
  const introRef = useRef(null);
  const [introVisible, setIntroVisible] = useState(false);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const section = introRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIntroVisible(true);
          observer.unobserve(section);
        }
      },
      {
        threshold: 0.35,
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!introVisible || images.length < 2) return;

    let interval;

    const timeout = setTimeout(() => {
      setActiveImage(1);

      interval = setInterval(() => {
        setActiveImage((current) => (current + 1) % images.length);
      }, IMAGE_INTERVAL);
    }, FIRST_IMAGE_INTERVAL);

    return () => {
      clearTimeout(timeout);
      if (interval) clearInterval(interval);
    };
  }, [introVisible]);

  return (
    <section
      id="video"
      ref={introRef}
      className={`original-landing-image ${
        introVisible ? 'intro-visible' : ''
      }`}
    >
      <div className="landing-slideshow">
        {images.map((image, index) => (
          <img
            key={image}
            src={image}
            alt=""
            aria-hidden="true"
            className={`landing-slide ${
              activeImage === index ? 'active' : ''
            }`}
          />
        ))}
      </div>

      <div className="landing-overlay">
        <div className="landing-overlay-content">
          <div className="landing-overlay-text">
            <h2 className="intro-title">
              It all started with a dream.
            </h2>

            <p className="intro-description">
              At 21, I left home for South Africa to chase a dream of filming wildlife. What started as a desire to see the natural world became a need to help others
               connect with and experience it for themselves.
              
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Intro;