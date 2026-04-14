"use client";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const AMBER_SHADES = [50, 100, 200, 300, 400, 50, 100, 200, 300] as const;

function AmberColumn() {
  return (
    <div className="flex flex-col items-center justify-center h-full gap-4 z-20">
      {AMBER_SHADES.map((shade, i) => (
        <div key={i} className={`w-32 h-20 bg-amber-${shade}`} />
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

  useGSAP(() => {
    const tl = gsap.timeline();

    // Intro: entrada das frases
    tl.to([intro1.current, intro2.current], {
      y: 0,
      ease: "power1.inOut",
      duration: 0.6,
    })

      .to({}, { duration: 0.9 })
      // Intro: saída da primeira frase
      .to(intro1.current, {
        y: -50,
        opacity: 0,
        ease: "power1.inOut",
        duration: 0.5,
      })
      .to(
        intro2.current,
        {
          y: -50,
          opacity: 0,
          ease: "power1.inOut",
          duration: 0.5,
        },
        "<=0.1",
      )
      // Transição para o contador
      .to(
        containerText.current,
        { opacity: 0, y: -50, ease: "power1.inOut", duration: 0.5 },
        "<",
      )
      .to(
        containerCount.current,
        { opacity: 1, y: 0, ease: "power1.inOut", duration: 0.5 },
        "<",
      )

      // Animação dos dígitos rolando até 9 (90%)
      .to(
        [digitContainer1.current, digitContainer2.current],
        {
          y: 0,
          duration: 1.5,
          ease: "power3.out",
          stagger: 0.1,
        },
        "<0.1",
      )
      .to(digit1.current, { y: "-90%", duration: 1.9, ease: "power3.out" }, "<")
      .to(
        digit2.current,
        { y: "-90%", duration: 1.9, ease: "power3.out" },
        "<0.1",
      )

      // Saída do contador e entrada do nome
      .to(
        containerCount.current,
        { opacity: 0, y: -50, ease: "power1.inOut", duration: 0.5 },
        "+=0",
      )
      .to(
        name1.current,
        { opacity: 1, x: 0, ease: "power1.inOut", duration: 0.5 },
        "<0.1",
      )
      .to(
        name2.current,
        { opacity: 1, x: 0, ease: "power1.inOut", duration: 0.5 },
        "<",
      )

      // Saída do nome
      .to(
        name1.current,
        { x: -200, ease: "power1.inOut", duration: 0.5 },
        "+=0.9",
      )
      .to(name2.current, { x: 200, ease: "power1.inOut", duration: 0.5 }, "<");
  });

  return (
    <section className="bg-black text-white min-h-screen flex justify-between items-center px-8 overflow-y-hidden">
      <AmberColumn />

      <div ref={containerText} className="relative">
        <p className="text-5xl flex flex-col overflow-hidden text-center pb-4">
          <span ref={intro1} className="translate-y-[49px]">
            Ideias ganham forma
          </span>
        </p>
        <p className="text-5xl flex flex-col overflow-hidden text-center pb-4">
          <span ref={intro2} className="translate-y-[-49px]">
            código ganha vida
          </span>
        </p>
      </div>

      <div
        ref={containerCount}
        className="flex text-5xl font-bold absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 opacity-0 translate-y-0"
      >
        {[0, 1].map((i) => (
          <div
            key={i}
            ref={i === 0 ? digitContainer1 : digitContainer2}
            className="overflow-hidden h-[60px] translate-y-[60px]"
          >
            <div ref={i === 0 ? digit1 : digit2}>
              {[...Array(10).keys()].map((n) => (
                <div key={n} className="h-[60px] leading-[60px]">
                  {n}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 flex">
        <p ref={name1} className="translate-x-[20px] opacity-0 block w-max">
          EROS
        </p>
        <p ref={name2} className="translate-x-[-20px] opacity-0 block w-max">
          MARIANO
        </p>
      </div>

      <AmberColumn />
      {/* <div className="bg-red-200 w-full h-full absolute top-0 left-0">aaa</div> */}

      {/* COLOCAR DIV CINZA DEBAIXO DO CONTEUDO, DUAS DIVS, ONDE ELAS VAO ABRIR PARA APARECER A HOME */}
    </section>
  );
}

export default Loading;
