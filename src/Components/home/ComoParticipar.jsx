import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";
import "../../CSS/como-participar.css";
import { Button } from "../Button";
import { Title } from "../Title";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Animation } from "../../data/Animation";
import { Detalhe } from "./Detalhe";
import { useTrackSection } from "../../data/useTrackSection";

export const ComoParticipar = () => {
  // const { ref } = useTrackSection();

  const token = localStorage.getItem("token");
  const cards = [
    {
      img: "/images/home/como-participar/1.webp",
      link: "/login/",
      linkToken: "/cadastrar-cupons/",

    },
    {
      img: "/images/home/como-participar/2.webp",
      link: "/produtos-participantes/",
    },
    {
      img: "/images/home/como-participar/3.webp",
      link: "/login/",
      linkToken: "/cadastrar-cupons/",
    },
    {
      img: "/images/home/como-participar/4.webp",
      link: "/login/",
      // linkToken: "/game/",
    },
    {
      img: "/images/home/como-participar/5.webp",
      link: "/login/",
      // linkToken: "/game/",
    },
  ];
  return (
    <section
      // ref={ref}
      id="como-participar"
      className={`section-home section-home-secondary`}
    >
      <Detalhe
        type="1-sec"
        className="-left-[5%] md:left-[2%] top-[25%] md:top-[15%]"
      />
      <Detalhe
        type="4-sec"
        className=" -right-[5%] md:right-[2%] bottom-[5%] md:bottom-[5%]"
      />
      <Title
        alt="Como Participar"
        titleImg="images/titles/como-participar.webp"
      />
      {/* Desktop exclusive */}
      {/* <div className="como-participar-desk-wrapper">
        {cards.map((item, index) => (
          <div className="como-participar-desk-card ">
            <Link
              className={`como-participar-desk-card-img-link  floating animation-delay-${index}`}
              key={item.img}
              to={
                item.linkToken
                  ? token
                    ? item.linkToken
                    : item.link
                  : item.link
              }
              target="_blank"
            >
              <motion.div className="como-participar-desk-card-img " {...Animation(index/10)}>
              <img
               
                className={` como-participar-desk-card-img  !p-64"
                }`}
                src={item.img}
                alt="Como Participar"
              />
              </motion.div>
            </Link>
            {index + 1 != cards.length ? (
              <motion.div {...Animation(index/10)} className={` como-participar-desk-card-arrow floating animation-delay-${index+1}`}>
              <img
                className={` como-participar-desk-card-arrow "
                }`}
                src="/images/base/arrow.webp"
                alt="Seta"
              />
              </motion.div>
            ) : (
              ""
            )}
          </div>
        ))}
      </div> */}
      <motion.div
        className="como-participar-swiper-wrapper "
        {...Animation()}
      >
        <button className="arrow-swiper custom-prev rotate-y-180  " />
        <Swiper
          className="como-participar-swiper"
          modules={[Navigation, Autoplay]}
          spaceBetween={-1}
          slidesPerView={1}
          rewind={true}
          navigation={{
            prevEl: ".custom-prev",
            nextEl: ".custom-next",
          }}
          pagination={{
            clickable: true,
            bulletClass: "swiper-pagination-bullet bg-como-participar-details",
          }}
        >
          {cards.map((item, index) => (
            <SwiperSlide
              key={item.img}
              className={`como-participar-swiper-slide`}
            >
              {({ isActive }) => (
                <Link
                  to={
                    item.linkToken
                      ? token
                        ? item.linkToken
                        : item.link
                      : item.link
                  }
                  target="_blank"
                >
                  <motion.div {...Animation()}>
                    <img
                      className={` como-participar-img swiper-img floating animation-delay-${index} ${!isActive && "opacity-25 pointer-events-none! "
                        }`}
                      src={item.img}
                      alt="Como Participar"
                    />
                  </motion.div>
                </Link>
              )}
            </SwiperSlide>
          ))}
        </Swiper>
        <button className="arrow-swiper custom-next  " />
      </motion.div>{" "}
    </section>
  );
};
