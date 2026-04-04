"use client";

import React from "react";
import gsap from "gsap";
import { ScrollTrigger, SplitText } from "gsap/all";
import Navbar from "./Navbar";
import Hero from "./Hero";

gsap.registerPlugin(ScrollTrigger, SplitText);

const FirstPage = () => {
  return (
    <main>
      <Navbar />
      <Hero />
    </main>
  );
};

export default FirstPage;
