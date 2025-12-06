import React from 'react';
import Hero from './hero/Hero';
import About from '../about/About';
import Skills from '../skills/Skills';
import Education from '../education/Education';
import Projects from '../projects/Projects';
import Contacts from '../contacts/Contacts';

const Home = () => {
    return (
        <div >
            <Hero></Hero>
            <About></About>
            <Skills></Skills>
            <Education></Education>
            <Projects></Projects>
            <Contacts></Contacts>
        </div>
    );
};

export default Home;