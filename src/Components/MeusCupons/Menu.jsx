import Swal from "sweetalert2";
import { Button } from "../Button";
import { useNavigate } from "react-router-dom";
import { color } from "motion";
import Container from "../Container";

export const Menu = ({ totalValor, chances, cupons, sorte }) => {
  let navigate = useNavigate();
  function openNumerosSorte() {
    Swal.fire({
      title:
        sorte.length > 0

          ? `VOCÊ POSSUI ${sorte.length} NÚMERO${sorte.length > 1 ? "S" : ""
          } DA SORTE`
          : `VOCÊ NÃO POSSUI NÚMEROS DA SORTE`,
      text: sorte
        .map((num) => {
          const strNum = num.toString().padStart(9, "0");
          return `${strNum.slice(-8, -5)}-${strNum.slice(-5)}`;
        })
        .join(" / "),
      showConfirmButton: true,
    });
  }

  function openPremios() {
    const hasPremios = premios.length > 0;

    console.log("OpenPremios:" + premios.map(item => item.desc_premio))



    const tabelaHTML = hasPremios
      ? `
      <table class="mx-auto  rounded-2xl border-4 border-secondary-700  overflow-hidden mt-6" style="width:90%; border-collapse: collapse; text-align: left; ">
        <thead  >
          <tr class="text-center text-primary-500 bg-secondary-700 w-full  ">
            <th  style=" padding: 8px;">Prêmio</th>
            <th style=" padding: 8px;">Código promocional</th>
          </tr>
        </thead>
        <tbody>
          ${premios
        .map(
          (item) => `
              <tr class="text-center divide-x-2 divide-gray-200 border-b-gray-200 border-2  ">
                <td style="padding: 8px;">R$ ${item.desc_premio}, 00</td>
                <td style="padding: 8px;">${item.vale_compras}</td>
              </tr>
            `
        )
        .join("")}
        </tbody>
      </table>
    `
      : "";

    Swal.fire({
      title: hasPremios
        ? `VOCÊ POSSUI ${premios.length} PRÊMIO${premios.length > 1 ? "S" : ""}`
        : `VOCÊ NÃO POSSUI PRÊMIO`,
      html: tabelaHTML,
      showConfirmButton: true,
      confirmButtonText: "OK",
    });
  }

  const itens = [
    {
      value: Number(String(totalValor ?? 0).replace(",", ".")).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
      }),
      title: "Total em Compras",
      button: false,
    },
    {
      value: cupons,
      title: "Cupons Cadastrados",
      // textValue: "text-primary-500",
      // classNameLabel: " text-primary-200",
      button: false,
    },
    {
      value: sorte.length,
      title: "Números da Sorte",
      // classNameLabel: " text-primary-100",
      button: {
        text: "Ver Números",
        color: 'primary',
        fill: 'outline',
        function: openNumerosSorte,
      },
    },

    {
      value: chances,
      title: "Chances no Balão Premiado",
      button: {
        text: "Jogar",
        color: "primary",
        fill: "outline",
        function: () => navigate("/game/"),
      },
    }

  ];
  return (
    <Container secondary className="flex w-full flex-col gap-4 max-w-7xl!   rounded-b-2xl! rounded-t-5xl!    bg-none bg-fixed bg-cover bg-no-repeat  ">


      <div className="flex flex-col md:flex-row gap-4 items-start justify-start w-full animate-fade-up animate-ease-linear px-2 md:px-4 flex-wrap">
        {itens.map((i, index) => (
          <div
            key={index}
            className="flex flex-1 flex-col  w-full justify-self-start relative"
          >
            <div className="flex flex-col w-full h-full items-center gap-4 container-sm  ">
              <div
                className={`flex items-center md:justify-center relative w-full h-full meus-cupons-menu-value   ${i.button ? "justify-between" : "justify-center"}`}
              >
                <div
                  className={`flex flex-col text-sm text-center justify-center items-center container   w-full md:gap-0  ${i.button ? "gap-2" : "gap-4"
                    }`}
                >
                  <p className={`text-3xl min-w-fit w-full md:text-4xl    ${i.textValue}  font-title tracking-wider  px-8 md:p-0`}>
                    {i.value}
                    {/* R$1005,92 */}
                  </p>
                  <div className={`flex justify-center min-w-min meus-cupons-menu-label ${i.classNameLabel}
                    } w-full  items-center px-8 md:p-0`}>
                    <h3
                      className={`text-center  leading-none px-6  font-bold flex justify-center items-center md:text-base ${i.button ? "text-xs" : "text-sm"
                        } `}
                    >
                      {i.title}
                    </h3>
                  </div>
                </div>
              </div>
              {i.button && (
                <Button
                  onClick={i.button.function}
                  className={`${i.button.classNameMD} text-base  max-w-full`}
                  color={i.button.color}
                  fill={i.button.fill}




                > {i.button.text}</Button>
              )}
            </div>
          </div>
        ))}
        <h2 className="text-secondary-500 w-full text-center  px-2 rounded-lg font-bold ">
          Apenas pedidos maiores que R$150,00 serão considerados para a promoção.
        </h2>

      </div>

    </Container>
  );
};
