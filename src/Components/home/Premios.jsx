import { Title } from "../Title";
import "../../CSS/premios.css";
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";
import { motion } from "motion/react";
import { Animation } from "../../data/Animation";
import { useTrackSection } from "../../data/useTrackSection";
import { Detalhe } from "./Detalhe";
import { useIsMobile } from "../../data/useIsMobile";
import { Button } from "../Button";

export const Premios = ({ shadow = true }) => {
  const { ref } = useTrackSection();
  const { isMobile } = useIsMobile(768);
  const token = localStorage.getItem("token");
  return (
    <section
      ref={ref}
      id="premios"
      className={`section-home section-home-primary ${!shadow ? "shadow-none" : ""}`}
    >
      <Detalhe
        type="1-pri"
        className="-left-[5%] md:left-[2%] top-[15%] md:top-[15%]"
      />
      <Detalhe
        type="4-pri"
        className=" -right-[5%] md:right-[2%] bottom-[40%] md:bottom-[5%]"
      />

      {isMobile && <Detalhe
        type="1-pri"
        className=" -left-[5%] md:left-[2%] bottom-[5%] md:bottom-[5%]"
      />}
      <div className="wrapper-home section-premios ">
        <Title alt="Prêmios" titleImg="images/titles/premios.webp" />
        {isMobile ? (
          <div className="premios-wrapper ">
            <div className="premios-div flex-col">
              <motion.div
                className="premios-img-wrapper w-3/4 "
                {...Animation(0.1)}
              >
                <img
                  src="/images/home/premios/tag-premio-final.webp"
                  alt="01 Carro** 8 Fiat Fastback Audace Turbo Sorteio 08/07"
                  className="premios-img drop-shadow-neon-xs floating "
                />
              </motion.div>
              <motion.div className="premios-img-wrapper" {...Animation(0.2)}>
                <img
                  src="/images/home/premios/premio-final.webp"
                  alt="Prêmio Final"
                  className="premios-img "
                />
              </motion.div>
            </div>

            <div className="premios-div ">
              <motion.div
                className="premios-img-wrapper w-3/4 "
                {...Animation(0.5)}
              >
                <img
                  src="/images/home/premios/tag-premio-medio.webp"
                  alt="06 Motos** Honda CG 160 Start Sorteio 30/05"
                  className="premios-img floating animation-delay-2 drop-shadow-neon-xs"
                />
              </motion.div>

              <motion.div className="premios-img-wrapper" {...Animation(0.4)}>
                <img
                  src="/images/home/premios/premio-medio.webp"
                  alt="Prêmio Médio"
                  className="premios-img "
                />
              </motion.div>
            </div>

            <motion.div
              className="premios-img-wrapper w-3/4"
              {...Animation(0.3)}
            >
              <img
                src="/images/home/premios/premio-inst.webp"
                alt="+ Prêmios De R$150* Em *Vales-Compra Todos Os Dias!"
                className="premios-img drop-shadow-neon-xs floating animation-delay-1"
              />
            </motion.div>
          </div>
        ) : (
          <div className=" premios-md-wrapper">
            <div className="premios-md-premios">
              <div className="premios-md-div flex-col">
                <motion.div
                  className="premios-md-img-wrapper "
                  {...Animation(0.1)}
                >
                  <img
                    src="/images/home/premios/tag-premio-final.webp"
                    alt="01 Carro** 8 Fiat Fastback Audace Turbo Sorteio 08/07"
                    className="premios-md-img drop-shadow-neon-xs floating w-2/5"
                  />
                </motion.div>
                <motion.div
                  className="premios-md-img-wrapper"
                  {...Animation(0.2)}
                >
                  <img
                    src="/images/home/premios/premio-final.webp"
                    alt="Prêmio Final"
                    className="premios-md-img "
                  />
                </motion.div>
              </div>

              <div className="premios-md-div flex-col">
                <motion.div
                  className="premios-md-img-wrapper w-1/3"
                  {...Animation(0.3)}
                >
                  <img
                    src="/images/home/premios/premio-inst.webp"
                    alt="+ Prêmios De R$150* Em *Vales-Compra Todos Os Dias!"
                    className="premios-md-img drop-shadow-neon-xs floating animation-delay-1"
                  />
                </motion.div>
                <div className="premios-md-div -space-x-[15%] items-start">
                  <motion.div
                    className="premios-md-img-wrapper"
                    {...Animation(0.4)}
                  >
                    <img
                      src="/images/home/premios/premio-medio.webp"
                      alt="06 Motos** Honda CG 160 Start Sorteio 30/05"
                      className="premios-md-img "
                    />
                  </motion.div>

                  <motion.div
                    className="premios-md-img-wrapper w-2/3"
                    {...Animation(0.5)}
                  >
                    <img
                      src="/images/home/premios/tag-premio-medio.webp"
                      alt="Prêmio Médio"
                      className="premios-md-img floating animation-delay-2 drop-shadow-neon-xs"
                    />
                  </motion.div>
                </div>
              </div>
            </div>
            <Button
              color="secondary"
              link={token ? "/cadastrar-cupons/" : "/login/"}
            >
              {token ? "Cadastrar cupons" : "Concorra agora!"}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};
