import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { Title } from "../Components/Title.jsx";
import api from "../services/api.js";
import { BalaoPremiado } from "../Components/Games/BalaoPremiado/BalaoPremiado.jsx"
import { Loading } from "../Components/Loading.jsx";
import Container from "../Components/Container.jsx";

export const Gameficacao = () => {
  const navigate = useNavigate();
  const [chances, setChances] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getApi = async () => {

      try {
        const data = await api.get("/game");
        setChances(Number(data.chances_disponiveis));
      } catch (err) {
        console.error("ops! ocorreu um erro" + err);
      } finally {
        setLoading(false);
      }
    };
    getApi();
  }, []);

  const chancesDisponiveis = loading ? "..." : chances;

  async function handleGamificacao() {
    if (chances === 0) return null;
    try {
      const data = await api.post("/game");
      setChances(Number(data.chances_disponiveis));
      return data;

    } catch (err) {

      Swal.fire({
        icon: "error",
        title: "Atenção!",
        text: "Entre em contato com o SAC",
        html: `${err}`,
        showCloseButton: true,
        confirmButtonColor: "#BE0044",
        confirmButtonText: "Ver Cupons",
        showConfirmButton: true,
      }).then((result) => {
        if (result.isConfirmed) {
          navigate("/meus-cupons/");
        } else {
          window.location.reload();
        }
      });

    }
  }

  return (
    <section className="main-internas pb-0 relative!">
      <Title
        titleImg={"/images/titles/game.webp"}
        alt={"Chute a Gol"}
        className={"title-game"}
        color="secondary"

      />
      <Container className="flex flex-col items-center justify-center gap-2 text-white">
        <h3 className="text-center text-lg md:text-2xl font-title justify-center itens-center  flex gap-2 uppercase font-black">
          Você tem{" "}
          <span className="text-4xl md:text-5xl   items-center justify-center mx-auto w-fit flex text-center text-accent-500 drop-shadow-sm -mt-3">
            {loading ? (
              <Loading className="w-fit " classNameIcon="!text-primary-300" />
            ) : (
              chancesDisponiveis
            )}
          </span>{" "}
          Chances
        </h3>
        <p className="text-lg font-paragraph ">
          Clique em um dos balões para saber se ganhou  {" "}
          <span className="font-bold text-accent-500">até R$150,00 em vales-compras!</span>
        </p>
      </Container>
      <article className="flex flex-col w-full justify-center items-center gap-10 md:gap-0 max-w-7xl relative">
        <div className="flex flex-col md:flex-row justify-center items-center  mx-auto gap-4 w-full">
          <div className="max-w-[550px]">
            <BalaoPremiado chances={chances} handleGamificacao={handleGamificacao} />
          </div>
        </div>
      </article>
    </section>
  );
};
