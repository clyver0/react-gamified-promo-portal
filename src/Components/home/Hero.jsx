import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";
import { useContext, useEffect } from "react";
import { AppContext } from "../../data/AppContext";
import { useInView } from "react-intersection-observer";
import { Detalhe } from "./Detalhe";
import { motion } from "motion/react";
import { Animation } from "../../data/Animation";
import { useTrackSection } from "../../data/useTrackSection";
import { useIsMobile } from "../../data/useIsMobile";
export const Hero = () => {
  const { ref } = useTrackSection();
  const token = localStorage.getItem("token");
  const { isMobile } = useIsMobile(768);

  return (
    <section
      ref={ref}
      id="index"
      className={` section-home section-home-primary section-hero overflow-hidden ${
        token && "md:pt-40 2xl:pt-44"
      } `}
    >
      <Detalhe
        type="1-pri"
        className="left-[2%] md:left-[2%] top-[30%] md:top-[25%] 2xl:md:top-[15%]"
      />
      <Detalhe
        type="2-pri"
        className="right-[2%] md:right-[2%] top-[52%] md:top-[25%] 2xl:md:top-[15%]"
      />
      <Detalhe
        type="3-pri"
        className="left-[2%] md:left-[2%] bottom-[3%] md:bottom-[5%]"
      />
      {!isMobile && (
        <Detalhe
          type="4-pri"
          className=" right-[2%] md:right-[2%] bottom-[12%] md:bottom-[5%]"
        />
      )}

      <div className="wrapper-hero ">
        {isMobile ? (
          <div className="div-hero ">
            <div className="div-wrapper-hero -space-y-[5%]">
              <motion.div {...Animation()} className="z-1">
                <img
                  className="img-hero floating"
                  alt="Promoção Aniversário de Prêmios Super A Atacadista"
                  src="/images/home/hero/selo.webp"
                />
              </motion.div>
              <motion.div {...Animation()} className="">
                <img
                  className="Carro** Fiat Fastback Audace Turbo"
                  alt="Persona"
                  src="/images/home/hero/premio-final.webp"
                />
              </motion.div>
            </div>

            <div className="div-wrapper-hero drop-shadow-neon-xs -space-y-[5%] w-[80%]">
              <motion.div {...Animation()} className="z-1">
                <img
                  className="img-hero floating "
                  alt="Concorra a 01 Carro** Fia Fastback Audace Turbo e 06 Motos** Honda CG 160 Start!"
                  src="/images/home/hero/chamada-premios.webp"
                />
              </motion.div>
              <motion.div {...Animation()} className="">
                <img
                  className="img-hero floating animation-delay-1 "
                  alt="+ Prêmios de R$150* em *Vales-Compras todos os dias!"
                  src="/images/home/hero/premio-inst.webp"
                />
              </motion.div>
            </div>

            <div className="div-wrapper-hero">
              <motion.div {...Animation()}>
                <img
                  className="img-hero floating animation-delay-2"
                  alt="Tudo o que você precisa. E muitos prêmios para comemorar!"
                  src="/images/home/hero/chamada.webp"
                />
              </motion.div>
              <motion.div {...Animation()}>
                <img
                  className="img-hero "
                  alt="200 mil em Vale-compras no Chute a Gol!"
                  src="/images/home/hero/premio-medio.webp"
                />
              </motion.div>
            </div>
          </div>
        ) : (
          <div className=" flex flex-row  justify-center mx-auto">
            <div className="div-hero-desk   -space-y-[5%]">
              <div className="floating img-wrapper-desk drop-shadow-neon-sm">
                <motion.img
                  {...Animation(0.1)}
                  alt="Promoção Aniversário de Prêmios Super A Atacadista"
                  className="img-hero-desk "
                  src="/images/home/hero/desktop/selo.webp"
                />
              </div>

              <div className=" img-wrapper-desk ">
                <motion.img
                  {...Animation(0.2)}
                  alt="Carro** Fiat Fastback Audace Turbo"
                  className="img-hero-desk "
                  src="/images/home/hero/desktop/premio-final.webp"
                />
              </div>
            </div>

            <div className="div-hero-desk  drop-shadow-neon-xs ">
              <div className="floating animation-delay-1 img-wrapper-desk ">
                <motion.img
                  {...Animation(0.3)}
                  alt="Concorra a 01 Carro** Fia Fastback Audace Turbo e 06 Motos** Honda CG 160 Start!"
                  className="img-hero-desk "
                  src="/images/home/hero/desktop/chamada-premios.webp"
                />
              </div>

              <div className="floating img-wrapper-desk ">
                <motion.img
                  {...Animation(0.4)}
                  alt="+ Prêmios de R$150* em *Vales-Compras todos os dias!"
                  className="img-hero-desk "
                  src="/images/home/hero/desktop/premio-inst.webp"
                />
              </div>
            </div>

            <div className="div-hero-desk   ">
              <div className="floating animation-delay-2 img-wrapper-desk h-fit z-5  ">
                <motion.img
                  {...Animation(0.5)}
                  alt="Tudo o que você precisa. E muitos prêmios para comemorar!"
                  className="img-hero-desk"
                  src="/images/home/hero/desktop/chamada.webp"
                />
              </div>
              <div className=" img-wrapper-desk   h-fit ">
                <motion.img
                  {...Animation(0.6)}
                  className="img-hero-desk"
                  alt="Goleada de economia pra sua obra!"
                  src="/images/home/hero/desktop/premio-medio.webp"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
