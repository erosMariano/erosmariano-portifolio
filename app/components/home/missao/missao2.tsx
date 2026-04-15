import DynamicText from "./dynamicText";

function Missao2() {
  return (
    <section className="p-6  text-[#BDBAB3] bg-[#0B0804] min-h-screen">
      <p className="flex justify-between text-sm lg:text-[1vw] mb-4 sm:mb-0">
        <span>MINHA</span>
        <span>MISSÃO</span>
        <span>EM</span>
        <span>2026</span>
        <span>É</span>
      </p>
      <p className="flex flex-col text-[7.79vw] text-[#BDBAB3]">
        <span className="block text-right  leading-[normal]">AUMENTAR</span>

        <span className="flex justify-between  leading-[normal] relative overflow-hidden">
          <span>SEUS</span>
          <DynamicText
            align="right"
            texts={["RESULTADOS", "CLIENTES", "ACESSOS"]}
            classCSs="bg-[linear-gradient(180deg,_#FFEEC8_0%,_#FFD0AA_100%)] bg-clip-text text-transparent"
          />
        </span>
        <span className="block text-right  leading-[normal] relative overflow-hidden">
          COM
        </span>

        <span className="relative overflow-hidden  leading-[normal] h-[10vw]">
          <DynamicText
            align="left"
            texts={[
              "EXPERIÊNCIAS DIGITAIS",
              "INTERFACES OTIMIZADAS",
              "ALTO IMPACTO",
            ]}
            classCSs="bg-[linear-gradient(180deg,_#FFEEC8_0%,_#FFD0AA_100%)] bg-clip-text text-transparent"
          />
        </span>
        <span className="block  leading-[normal]">E DESENVOLVIMENTO</span>
      </p>
    </section>
  );
}

export default Missao2;
