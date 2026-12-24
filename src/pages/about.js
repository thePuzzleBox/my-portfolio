import React from 'react';

import Layout from '../components/Layout';
import Header from '../components/Header';
import Footer from '../components/Footer2';
import portrait from '../assets/images/img.jpg';
import background from '../assets/images/ah.jpg';

const AboutPage = () => (
  <Layout>
    <div className="about-page">
      <Header />

      <section id="about" className="about-section text-left">
        <div className="about-background">
          <img src={background} alt="" />
        </div>

        <div className="container">
          <div className="row">
            <div className="about-image">
              <img src={portrait} className="img-fluid" alt="Jalen Smith Photo" />
            </div>

            <div className="col-lg-7">
              <h2 className="fg text-black mb-4 text-center">
                {/*possible title */}
              </h2>

              <p className="fg text-black">
                Jalen is a nomadic documentary filmmaker and conservation storyteller drawn to stories that explore something fundamental about the human experience.

                <br /><br />Having worked alongside communities around the world, he captures the lives, cultures, and relationships shaped by the natural world and what they reveal about our place within it. 
                Also passionate about working with youth, he uses storytelling and outdoor education as means to foster care for nature and each other.

                <br /><br />His portfolio spans documentary film and photography in expedition environments across land and sea. Based in Los Angeles, Jalen has worked with organizations such as The Nature Conservancy and OceanX,
                and is currently focusing on stories within the US. He earned his B.A. from Yale University after starting his education at community college.

                <br /><br />When he’s not in the field, he can usually be found skateboarding, planting trees big and small, getting people outside, or sitting at a piano.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>

    <Footer />
  </Layout>
);

export default AboutPage;