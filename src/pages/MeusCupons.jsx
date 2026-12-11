import { useEffect, useState } from "react";
import api from "../services/api.js";
import { Cupom } from "../Components/MeusCupons/Cupom.jsx";
import { Title } from "../Components/Title.jsx";
import { Menu } from "../Components/MeusCupons/Menu.jsx";
import { Button } from "../Components/Button.jsx";
import { Loading } from "../Components/Loading.jsx";
import { FeedbackModal } from "../Components/MeusCupons/CouponFeedback/FeedbackModal.jsx";

export const MeusCupons = () => {
  const [open, setOpen] = useState(null);
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState({});

  const handleAccordionClick = (index) => {
    setOpen((prevOpenAccordion) =>
      prevOpenAccordion === index ? null : index,
    );
  };

  useEffect(() => {
    api.get("/coupon").then((response) => {
      setData(response);
      setLoading(false);
    });
  }, []);


  return (
    <>
      <section className="main-internas">
        <Title
          titleImg={"/images/titles/meus-cupons.webp"}
          color="secondary"
          alt={"Meus Cupons"}
          className={"w-44!"}
        />

        <div className="w-full flex flex-col gap-4 justify-center items-center ">
          {loading ? (
            <Loading classNameIcon="!text-secondary-700" />
          ) : data.cupons.length > 0 ? (
            <div className="flex flex-col gap-12 w-full max-w-7xl items-center justify-center ">
              <Menu
                totalValor={data.saldo.saldo}
                cupons={data.cupons.length}
                chances={data.saldo.chances}
                sorte={data.sorte}
              />
              {/* <p className="text-white max-w-4xl text-center">*Apenas <b>pedidos maiores que R$10,00</b> serão considerados para promoção. <b> Sua nota pode demorar até 72h para ser efetivada </b> após a realização da compra.</p> */}

              <section className="flex flex-col gap-8 w-full items-center justify-center max-w-7xl  ">
                {data.cupons.map((cupom, index) => {
                  return (
                    <Cupom
                      key={index}
                      cupom={cupom}
                      open={index === open}
                      onClick={() => handleAccordionClick(index)}
                    />
                  );
                })}
                <Button link="/cadastrar-cupons/" fill="outline">
                  Cadastrar Cupons
                </Button>
              </section>
            </div>
          ) : (
            <div className="flex flex-col gap-4 w-full max-w-7xl items-center justify-center ">
              <Menu
                totalValor={data.valor_total_pedidos}
                chances={data.saldo.chances}
                cupons={data.cupons.length}
                sorte={data.sorte}
                // premios={data.premios.length}
              />
              <h2 className="text-secondary-700 w-full text-center py-2 px-2 rounded-lg ">
                Você ainda não possui nenhum cupom cadastrado. <br />
              </h2>
              <Button link="/cadastrar-cupons/" fill="outline">
                Cadastrar Cupons
              </Button>
            </div>
          )}
        </div>
        <FeedbackModal />
      </section>
    </>
  );
};
