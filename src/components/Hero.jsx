"use client";

import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/all";
import { useMediaQuery } from "react-responsive";
import { ScrollTrigger } from "gsap/all";

const Hero = () => {
  const videoRef = useRef();

  const isMobile = useMediaQuery({ maxWidth: 767 });

  useGSAP(() => {
    const heroSplit = new SplitText(".title", { type: "chars, words" });
    const paragraphSplit = new SplitText(".subtitle", { type: "lines" });

    heroSplit.chars.forEach((char) => char.classList.add("text-gradient"));

    gsap.from(heroSplit.chars, {
      yPercent: 100,
      duration: 1.8,
      ease: "expo.out",
      stagger: 0.05,
    });
    // gsap.from(heroSplit.chars, {
    //   yPercent: 100,
    //   stagger: {
    //     amount: 0.5,
    //     axis: "x",
    //     from: "start",
    //   },
    // });

    gsap.from(paragraphSplit.lines, {
      opacity: 0,
      yPercent: 100,
      duration: 1.8,
      ease: "expo.out",
      stagger: 0.06,
      delay: 1,
    });

    gsap
      .timeline({
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
          invalidateOnRefresh: true,
        },
      })
      .to(".right-leaf", { y: 200 }, 0)
      .to(".left-leaf", { y: -200 }, 0);

    const startValue = isMobile ? "top 50%" : "center 50%";
    const endValue = isMobile ? "120% top" : "bottom top";

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "video",
        start: startValue,
        end: endValue,
        scrub: true,
        invalidateOnRefresh: true,
      },
    });

    // production
    // videoRef.current.onloadedmetadata = () => {
    //   tl.fromTo(
    //     videoRef.current,
    //     {
    //       opacity: 1,
    //     },
    //     {
    //       opacity: 0.5,
    //       currentTime: videoRef.current.duration,
    //     },
    //   );
    // };

    //dev
    tl.fromTo(
      videoRef.current,
      {
        opacity: 1,
      },
      {
        opacity: 0.5,
        currentTime: videoRef.current.duration,
      },
    );

    // pin till end of page while the scroll animation ends earlier

    ScrollTrigger.create({
      trigger: "#parent",
      start: "top top",
      end: "bottom bottom",
      pin: "video",
      invalidateOnRefresh: true,
    });
  }, []);
  return (
    <>
      <section id="hero" className="noisy">
        <h1 className="title"> MOJITO</h1>
        <img
          src="/images/hero-left-leaf.png"
          alt="left-leaf"
          className="left-leaf"
        />
        <img
          src="/images/hero-right-leaf.png"
          alt="right-leaf"
          className="right-leaf"
        />
        <div className="body">
          <div className="content">
            <div className="space-y-5 hidden md:block">
              <p>Cool. Crisp. Classic.</p>
              <p>
                Sip the Spirit <br /> of Summer
              </p>
            </div>
            <div className="view-cocktails">
              <p className="subtitle">
                Every cocktail on our menu is a blend of premium ingredients,
                creative flair, and timeless recipes — designed to delight your
                senses.
              </p>
              <a href="#cocktails">View Cocktails</a>
            </div>
          </div>
        </div>
      </section>
      <div className="video absolute inset-0">
        <video
          src="/videos/output.mp4"
          muted
          playsInline
          preload="auto"
          ref={videoRef}
        />
      </div>
    </>
  );
};

export default Hero;
