import Link from "next/link";
import React from "react";
import { navLinks } from "@/utils/constants";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const Navbar = () => {
  useGSAP(() => {
    const navTween = gsap.timeline({
      scrollTrigger: {
        trigger: "nav",
        start: "bottom top",
        toggleActions: "restart none reset none",
      },
    });

    navTween.fromTo(
      "nav",
      {
        backgroundColor: "transparent",
      },
      {
        backgroundColor: "#00000050",
        backgroundFilter: "blur(10px)",
        duration: 1,
        ease: "power1.inOut",
      },
    );
  }, []);
  return (
    <nav>
      <div>
        <Link href="#homw" className="flex items-center gap-2">
          <div className="relative aspect-square">
            <Image
              src={"/images/logo.png"}
              alt="logo"
              fill
              className="object-contain"
              priority
            />
          </div>
          <p>Velvet Pour</p>
        </Link>

        <ul>
          {navLinks.map((link) => {
            return (
              <li key={link.id}>
                <Link href={`#${link.id}`}>
                  <p>{link.title}</p>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
