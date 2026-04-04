"use client";

import React from "react";
import gsap from "gsap";
import { ScrollTrigger, SplitText } from "gsap/all";
import Navbar from "./Navbar";
import Hero from "./Hero";
import Cocktals from "./Cocktals";
import About from "./About";

gsap.registerPlugin(ScrollTrigger, SplitText);

const FirstPage = () => {
  return (
    <main>
      <Navbar />
      <div className="" id="parent">
        <Hero />
        <Cocktals />
      </div>
      <About />
    </main>
  );
};

export default FirstPage;
