import { Button } from "../../Components/Button"
import api from "../../../src/services/api"
import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay, Navigation } from "swiper/modules"
import { Accordion } from "../Accordion"
import { useState, useEffect } from "react"
import "../../CSS/meus-premios.css"

export const AccordionPremiosGanhos = ({ open, onClick }) => {
  const [titlePremiosGanhos, setTitlePremiosGanhos] = useState(
    "Você ainda não tem prêmios",
  )
  const [qtdPremios, setQtdPremios] = useState(0)
  const [cardsPremios, setCardsPremios] = useState([])

  const returnPremioCard = (descPremio) => {
    let cardInfo;
    switch (descPremio.toString()) {
      case "150":
        cardInfo = {
          title: "prêmio instantâneo",
          img: "/images/telas-internas/meus-premios/premio-150.webp",
        }
        break



      case "1":
        cardInfo = {
          title: "carro",
          img: "/images/telas-internas/meus-premios/premio-carro.webp",
        }
        break

      case "2":
        cardInfo = {
          title: "moto",
          img: "/images/telas-internas/meus-premios/premio-moto.webp",
        }
        break

      default:
        break
    }
    return cardInfo
  }

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await api.get("/award")

        const allCardsPremios = []
        if (data && Array.isArray(data)) {
          data.forEach((e) => {
            const card = returnPremioCard(e.desc_premio)
            if (card) {
              allCardsPremios.push(card)
            }
          })

          const qtdPremios = allCardsPremios.length
          setQtdPremios(qtdPremios)
          setTitlePremiosGanhos(
            `Você já ganhou ${qtdPremios === 1 ? "1 prêmio" : `${qtdPremios} prêmios`
            }`,
          )
          setCardsPremios(allCardsPremios)
        } else {
          setCardsPremios([])
        }
      } catch (error) {
        console.error("Error fetching data:", error)
      }
    }

    fetchData()
  }, [])

  return (
    <>
      {cardsPremios.length > 0 ? (
        // Caso haja prêmios
        <div className="flex flex-col items-center justify-center  text-white text-xl " >
          <Accordion titleButton='Você já ganhou!' open={open} onClick={onClick} headerClass="meus-premios-header"
            className="meus-premios-accordion" >
            <section id='meus-premios' className={`h-auto flex! flex-col items-center justify-center `}>
              <Swiper
                modules={[Navigation, Autoplay]}
                rewind={true}
                spaceBetween={-10}
                slidesPerView={1}
                slidesPerGroup={1}
                navigation={{
                  prevEl: "mx-auto w-full #meus-premios .swiper-button-prev",
                  nextEl: "mx-auto w-full #meus-premios .swiper-button-next",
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
                {cardsPremios.map((card, index) => (
                  <SwiperSlide key={index} className='flex! items-center justify-center'>
                    {/* Ajustar classes */}

                    <img
                      className='md:w-[65%] h-auto '
                      src={card.img}
                      alt={card.title}
                    />

                  </SwiperSlide>
                ))}
              </Swiper>
            </section>
          </Accordion>

        </div>
      ) : (
        // Caso não haja prêmios
        <div className='flex w-full flex-col items-center justify-center gap-4'>
          <p className='text-white  text-xl text-center  '>
            Parece que você ainda não tem prêmios...{" "}

          </p>

        </div>
      )}

    </>
  )
}
