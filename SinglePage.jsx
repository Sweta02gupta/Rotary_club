import React from 'react';
import Home from '../../pages/Home';
import About from '../../pages/About';
import Events from '../../pages/Events';
import Contact from '../../pages/Contact';
import Donation from '../../pages/Donation';

const SinglePage = () => {
  return (
    <div>
      <section id="home" >
       <Home />
      </section>

      <section id="events" >
        <Events />
      </section>

      <section id="about" >
        <About />
      </section>

      

      <section id="contact" >
        <Contact />
      </section>

      <section id="donation" >
        <Donation />
      </section>
    </div>
  );
};

export default SinglePage;
