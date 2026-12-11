import { useState } from "react";
import { GanhadoresSorteioCarro } from "../Ganhadores/GanhadoresSorteioCarro";
import { GanhadoresSorteioMoto } from "../Ganhadores/GanhadoresSorteioMoto";
import { GanhadoresInstantaneo } from "../Ganhadores/GanhadoresInstantaneo";
import { Title } from "../Title";

export const Ganhadores = () => {
  const [openSection, setOpenSection] = useState("instantaneo");

  const toggleSection = (section) => {
    setOpenSection((prev) => (prev === section ? null : section));
  };

  return (
    <section id="ganhadores" className="main-internas">
      <Title
        titleImg={"/images/titles/ganhadores.webp"}
        alt={"Ganhadores"}
        className={"w-72!"}
      />

      <div className="content-internas">
        <GanhadoresSorteioCarro
          open={openSection === "carro"}
          onClick={() => toggleSection("carro")}
        />
        <GanhadoresSorteioMoto
          open={openSection === "moto"}
          onClick={() => toggleSection("moto")}
        />
        <GanhadoresInstantaneo
          open={openSection === "instantaneo"}
          onClick={() => toggleSection("instantaneo")}
        />
      </div>
    </section>
  );
};
