"use client";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Hero from "./hero";

import Image1 from "@/app/images/hero/image1.jpg";
import Image2 from "@/app/images/hero/image2.jpg";
import Image3 from "@/app/images/hero/image3.jpg";
import Image4 from "@/app/images/hero/image4.jpg";
import Image5 from "@/app/images/hero/image5.jpg";
import Image from "next/image";
import localFont from "next/font/local";

const loadingFont = localFont({
  src: "../../fonts/Le_Major_Font/LeMajor-Regular.ttf",
});

gsap.registerPlugin(useGSAP);

const AMBER_SHADES = [
  Image1,
  Image2,
  Image3,
  Image4,
  Image5,
  Image1,
  Image2,
  Image3,
  Image4,
  Image5,
] as const;

interface AmberColumnProps {
  ref: React.Ref<HTMLDivElement>;
  class: string;
}
function AmberColumn({ ref, class: className }: AmberColumnProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center h-full gap-[148px] z-20 ${className}`}
      ref={ref}
    >
      {AMBER_SHADES.map((shade, i) => (
        <Image
          key={i}
          src={shade}
          alt={`Amber shade ${i}`}
          className="w-[263px] h-[148px] object-cover rounded"
        />
      ))}
    </div>
  );
}

function Loading() {
  const intro1 = useRef<HTMLSpanElement>(null);
  const intro2 = useRef<HTMLSpanElement>(null);
  const containerText = useRef<HTMLDivElement>(null);
  const digit1 = useRef<HTMLDivElement>(null);
  const digit2 = useRef<HTMLDivElement>(null);
  const containerCount = useRef<HTMLDivElement>(null);
  const digitContainer1 = useRef<HTMLDivElement>(null);
  const digitContainer2 = useRef<HTMLDivElement>(null);
  const name1 = useRef<HTMLParagraphElement>(null);
  const name2 = useRef<HTMLParagraphElement>(null);
  const layerHero = useRef<HTMLDivElement>(null);
  const layerHero2 = useRef<HTMLDivElement>(null);
  const openHeroPage = useRef<HTMLDivElement>(null);
  const heroPage = useRef<HTMLDivElement>(null);
  const amberColumn1 = useRef<HTMLDivElement>(null);
  const amberColumn2 = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const tl = gsap.timeline();

    // Intro: entrada das frases
    tl.to(
      [intro1.current, intro2.current],
      {
        y: 0,
        ease: "power1.inOut",
        duration: 0.6,
      },
      0,
    )
      .to(
        amberColumn2.current,
        {
          y: "-45%",
          ease: "power3.out",
          duration: 1.8,
        },
        0,
      )

      .to(
        amberColumn1.current,
        {
          y: "45%",
          ease: "power3.out",
          duration: 1.8,
        },
        0,
      );

    // // Intro: saída da primeira frase
    // .to(intro1.current, {
    //   y: -50,
    //   opacity: 0,
    //   ease: "power1.inOut",
    //   duration: 0.5,
    // })
    // .to(
    //   intro2.current,
    //   {
    //     y: -50,
    //     opacity: 0,
    //     ease: "power1.inOut",
    //     duration: 0.5,
    //   },
    //   "<=0.1",
    // )
    // .to(
    //   amberColumn1.current,
    //   { y: "-100%", ease: "power1.out", duration: 3 },
    //   "<",
    // )

    // .to(
    //   amberColumn2.current,
    //   { y: "100%", ease: "power1.out", duration: 3 },
    //   "<",
    // )

    // // Transição para o contador
    // .to(
    //   containerText.current,
    //   { opacity: 0, y: -50, ease: "power1.inOut", duration: 0.5 },
    //   "<",
    // )
    // .to(
    //   containerCount.current,
    //   { opacity: 1, y: 0, ease: "power1.inOut", duration: 0.5 },
    //   "<",
    // )

    // // Animação dos dígitos rolando até 9 (90%)
    // .to(
    //   [digitContainer1.current, digitContainer2.current],
    //   {
    //     y: 0,
    //     duration: 0.3, // 👈 era 1.5, agora termina rápido
    //     ease: "power3.out",
    //     stagger: 0.1,
    //   },
    //   "<0.1",
    // )
    // .to(digit1.current, { y: "-90%", duration: 1.5, ease: "power3.out" }, "<")
    // .to(
    //   digit2.current,
    //   { y: "-90%", duration: 1.5, ease: "power3.out" },
    //   "<0.1",
    // )
    // .addLabel("digitsEnd")

    // .to(
    //   containerCount.current,
    //   { opacity: 0, y: -50, ease: "power2.in", duration: 0.3 },
    //   "-=1",
    // )
    // .to(
    //   name1.current,
    //   { opacity: 1, x: 0, ease: "power1.inOut", duration: 0.5 },
    //   "<=0.1",
    // )
    // .to(
    //   name2.current,
    //   { opacity: 1, x: 0, ease: "power1.inOut", duration: 0.5 },
    //   "<",
    // )

    // // Saída do nome
    // .to(
    //   name1.current,
    //   { x: -200, ease: "power1.inOut", duration: 0.5 },
    //   "+=0.1",
    // )
    // .to(name2.current, { x: 200, ease: "power1.inOut", duration: 0.5 }, "<")
    // .to(
    //   openHeroPage.current,
    //   { opacity: 1, ease: "power1.inOut", duration: 0.5 },
    //   "<0.2",
    // )
    // .to(
    //   layerHero.current,
    //   { x: "-100%", ease: "power1.inOut", duration: 0.7, delay: 1 },
    //   "<",
    // )
    // .to(
    //   layerHero2.current,
    //   { x: "100%", ease: "power1.inOut", duration: 0.7 },
    //   "<",
    // )
    // .to(name1.current, { y: 30, opacity: 0, duration: 0.2 }, "<")
    // .to(name2.current, { y: -30, opacity: 0, duration: 0.2 }, "<")

    // .to(
    //   heroPage.current,
    //   { opacity: 1, ease: "power1.inOut", duration: 0.1 },
    //   "<",
    // );
  });

  return (
    <div className={loadingFont.className}>
      <section className="bg-[#0B0804] text-white min-h-screen max-h-screen flex justify-between items-center px-8 overflow-y-hidden">
        <AmberColumn ref={amberColumn1} class="translate-y-[100%]" />

        <div className="flex relative">
          <div className="flex flex-col gap-10 text-xs absolute left-0 top-0">
            {[...Array(30).keys()].map((n) => (
              <span key={n} className="text-[#FFEEC8] -rotate-90">
                123
              </span>
            ))}
          </div>

          <div ref={containerText} className="relative text-[#FFEEC8]">
            <p className="text-5xl flex flex-col overflow-hidden text-center leading-normal">
              <span ref={intro1} className="translate-y-[92px]">
                ideias ganham forma
              </span>
            </p>
            <p className="text-5xl flex flex-col overflow-hidden text-center leading-normal">
              <span ref={intro2} className="translate-y-[-92px]">
                código ganha vida
              </span>
            </p>
          </div>

          <div>
            <span>123</span>
          </div>
        </div>

        <div
          ref={containerCount}
          className="flex text-5xl font-bold absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 opacity-0 translate-y-0 text-[#FFEEC8]"
        >
          {[0, 1].map((i) => (
            <div
              key={i}
              ref={i === 0 ? digitContainer1 : digitContainer2}
              className="overflow-hidden h-[60px] translate-y-[60px]"
            >
              <div ref={i === 0 ? digit1 : digit2}>
                {[...Array(10).keys()].map((n) => (
                  <div key={n} className="h-[60px] leading-[60px] text-5xl">
                    {n}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 flex z-40 leading-normal text-[#FFEEC8] text-5xl">
          <p ref={name1} className="translate-x-[20px] opacity-0 block w-max">
            EROS
          </p>
          <p
            ref={name2}
            className="translate-x-[-20px] opacity-0 block w-max z-40 leading-normal"
          >
            MARIANO
          </p>
        </div>

        <AmberColumn ref={amberColumn2} class="translate-y-[-100%]" />
      </section>
      <div
        ref={openHeroPage}
        className="w-full h-screen absolute top-0 left-0 opacity-0 flex"
      >
        <div
          className="bg-[#1D1C1B] h-auto flex-1 relative z-30"
          ref={layerHero}
        ></div>
        <div
          className="bg-[#1D1C1B] h-auto flex-1 relative z-30"
          ref={layerHero2}
        ></div>
        <div
          className="absolute top-0 left-0 w-full h-screen z-20 opacity-[1]"
          ref={heroPage}
        >
          <Hero />
        </div>
      </div>
    </div>
  );
}

export default Loading;
