import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { motion } from "motion/react";
import { Animation, MarcasAnimation } from "../../data/Animation";
import { Accordion } from "../Accordion";
import { Button } from "../Button";
import "../../CSS/meus-premios.css"

export const AccordionPremios = ({ open, onClick }) => {
  const premios = [
    {
      title: 'prêmio instantâneo',
      img: '/images/telas-internas/meus-premios/premio-150.webp'
    },
    {
      title: 'moto',
      img: '/images/telas-internas/meus-premios/premio-moto.webp'
    },
    {
      title: 'carro',
      img: '/images/telas-internas/meus-premios/premio-carro.webp'
    },

  ];

  return (
    <div>
      <Accordion titleButton='Você ainda pode ganhar:' open={open} onClick={onClick} headerClass="meus-premios-header"
        className="meus-premios-accordion"  >
        <section
          id="meus-premios"
          className={`h-auto flex flex-col `}
        >
          <motion.div className="swiper-div  " {...Animation()}>
            <button className="arrow-swiper premios-prev  rotate-y-180  " />
            <Swiper
              className="swiper-meus-premios  flex! items-center justify-center"
              modules={[Navigation, Autoplay]}
              spaceBetween={24}
              slidesPerView={1.5}

              rewind={true}
              navigation={{
                prevEl: " .premios-prev",
                nextEl: " .premios-next",
              }}
              breakpoints={{
                520: {
                  slidesPerView: 2.5,


                },
                768: {
                  slidesPerView: 2.5,

                },
                1400: {
                  slidesPerView: 3,

                },
              }}
            >
              {premios.map((card, index) => (
                <SwiperSlide key={index} className="flex! items-center justify-center">
                  {/* Ajustar classes */}

                  <img
                    className="md:w-[65%] h-auto mx-auto  "
                    src={card.img}
                    alt={card.title}
                  />

                </SwiperSlide>
              ))}
            </Swiper>
            <button className="arrow-swiper premios-next " />
          </motion.div>

        </section>
      </Accordion>
      <div className="flex flex-col items-center justify-center w-full mt-6 gap-4 text-xl">
        <p className="font-extrabold text-accent-500 text-center"> Jogue para concorrer a diversos prêmios <span className="font-normal text-white">ou</span>  cadastre cupons e aumente suas chances!. </p>
        <div className="flex flex-col md:flex-row gap-6 md:gap-0  w-full items-center justify-center">
          <Button
            icon
            title='Cadastrar'
            fill="outline"
            color="secondary"
            link='/cadastrar-cupons/'> Cadastrar cupom</Button>
          {/* <Button
          icon
            title='Cadastrar'
            color="secondary"

            link='/game/'> Jogar Balão Premiado</Button> */}
        </div>
      </div>
    </div>
  );
};
