import React, { useEffect, useRef, useState } from 'react';

import '../assets/sass/_featured.scss';

const Featured = ({
  image,
  alt,
  imageLink,
  titleLink,
  title,
  year,
  type,
  description,
  reverse = false,
}) => {
  const featuredRef = useRef(null);
  const [featuredVisible, setFeaturedVisible] = useState(false);

  useEffect(() => {
    const section = featuredRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setFeaturedVisible(true);
          observer.unobserve(section);
        }
      },
      {
        threshold: 0.2,
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={featuredRef}
      className={`featured py-5 ${featuredVisible ? 'is-visible' : ''} ${
        reverse ? 'featured-reverse' : ''
      }`}
    >
      <div className="container-fluid px-0">
        <div className="row no-gutters align-items-center">

          <div className="col-lg-6 featured-image-column">
            <div className="featured-image-wrapper">
              <a
                href={imageLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src={image}
                  alt={alt}
                  className="img-fluid featured-image"
                />
              </a>
            </div>
          </div>

          <div className="col-lg-6 featured-text-column">
            <div className="featured-text-wrapper">
              <div className="featured-text">
                <h4>
                  <a
                    href={titleLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <i>{title} ({year})</i>
                  </a>
                </h4>
                <br />
                <h5>{type}</h5>
                <br />
                <p>{description}</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Featured;