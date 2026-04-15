"use client";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

interface DynamicTextProps {
  texts: string[];
  classCSs: string;
  align: "left" | "right";
}

function DynamicText({ texts, classCSs, align }: Readonly<DynamicTextProps>) {
  const text1 = useRef<HTMLSpanElement>(null);
  const text2 = useRef<HTMLSpanElement>(null);
  const text3 = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({ repeat: -1, repeatDelay: 0 });
    tl.to({}, { duration: 3.5 })

      .to(text1.current, {
        y: "-120%",
        opacity: 0,
        ease: "power1.inOut",
        duration: 1,
      })

      .to(
        text2.current,
        {
          y: "-120%",
          opacity: 1,
          ease: "power1.inOut",
          duration: 1,
        },
        "<=0.2",
      )
      .to(text1.current, {
        y: "100%",
        opacity: 0,
        duration: 0,
        ease: "power1.inOut",
      })
      .to({}, { duration: 3.5 })
      .to(text2.current, {
        y: "-200%",
        opacity: 0,
        ease: "power1.inOut",
        duration: 1,
      })
      .to(
        text3.current,
        {
          y: "-120%",
          opacity: 1,
          ease: "power1.inOut",
          duration: 1,
        },
        "<=0.2",
      )
      .to({}, { duration: 3.5 })

      .to(
        text3.current,
        {
          y: "-200%",
          opacity: 0,
          ease: "power1.inOut",
          duration: 1,
        },
        "<=2",
      )

      .to(
        text1.current,
        {
          y: "0%",
          opacity: 1,
          duration: 1,
          ease: "power1.inOut",
        },
        "<=0.1",
      )

      .to({}, { duration: 0.5 });
  });
  return (
    <>
      <span
        ref={text1}
        className={`absolute ${align === "left" ? "left-0" : "right-0"} inline-block h-[1em] overflow-hidden align-baseline ${classCSs}`}
      >
        {texts[0]}
      </span>

      <span
        ref={text2}
        className={`absolute ${align === "left" ? "left-0" : "right-0"} inline-block h-[1em] overflow-hidden align-baseline top-full ${classCSs}`}
      >
        {texts[1]}
      </span>

      <span
        ref={text3}
        className={`absolute ${align === "left" ? "left-0" : "right-0"} inline-block h-[1em] overflow-hidden align-baseline top-full opacity-0 ${classCSs}`}
      >
        {texts[2]}
      </span>
    </>
  );
}

export default DynamicText;
