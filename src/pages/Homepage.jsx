import { MarcasParticipantes } from "../Components/home/MarcasParticipantes/MarcasParticipantes";
import { Video } from "../Components/home/Video";
import { ComoParticipar } from "./../Components/home/ComoParticipar";
import { Hero } from "../Components/home/Hero";
import { Premios } from "./../Components/home/Premios";
import { MarcasImpulsionadoras } from "./../Components/home/MarcasImpulsionadoras";
import Swal from "sweetalert2";
import { useState, useEffect } from "react";
import api from "../services/api";
import { Ganhadores } from "../Components/home/Ganhadores";
import { Duvidas } from "../Components/home/Duvidas";
import { BottomBar } from "../Components/home/BottomBar";
import { UiKit } from "../Components/home/UiKit";
import { useIsMobile } from "../data/useIsMobile";

// import { Button } from "../Components/Button";
// import { useABTest } from "../data/useABTest";

export const Homepage = () => {
  const [data, setData] = useState([]);
  const [video, setVideo] = useState('');
  // const variant = useABTest("floating-button");
  const { isMobile } = useIsMobile(768);

  useEffect(() => {
    api
      .get("/campaign")
      .then((data) => {
        setData(data);
        setVideo(data.link_video);
        const agora = new Date();
        const dtFimCampanha = data.data_cadastro_cupom_campanha
          ? new Date(
            data.data_cadastro_cupom_campanha.replaceAll("-", "/") +
            " 23:59:59",
          )
          : null;
        api.get("/winner").then((winners) => {
          const temPremioFinal = winners?.some(
            (premioFinal) => premioFinal.nome_premio === "Carro",
          );

          let modalImg = null;

          if (temPremioFinal && agora > dtFimCampanha) {
            modalImg = "/images/modals/campanha-encerrada-ganhadores.webp";
          } else if (dtFimCampanha && agora > dtFimCampanha) {
            modalImg = "/images/modals/campanha-encerrada.webp";
          }

          if (modalImg) {
            Swal.fire({
              showConfirmButton: false,
              background: "transparent",
              title: "",
              showCloseButton: true,
              html: `
              <img class="cursor-pointer mx-auto w-full" 
                   src="${modalImg}" 
                   alt="Aviso" 
                   onclick="document.querySelector('.swal2-close').click()">
            `,
            });
          }
        });
      })
      .catch((err) => {
        console.error("ops! ocorreu um erro" + err);
      });
  }, []);

  return (
    <main id="homepage" className="flex flex-col-reverse -space-y-16">
      <MarcasParticipantes />
      {video && <Video linkVideo={video} />}
      {/* <Video/> */}
      <Premios shadow={false} />
      <ComoParticipar />
      {/* <UiKit/> */}
      <Hero />
      <BottomBar />
      {!isMobile && <div />}
    </main>
  );
};
