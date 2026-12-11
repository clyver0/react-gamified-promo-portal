import { Button } from "../Button";
import { Navigation } from "./Navigation";
import { Burger } from "./Burger";
import { Link } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import { useContext } from "react";
import { AppContext } from "../../data/AppContext";
import { FaUser } from "react-icons/fa";

export const HeaderTop = ({
  isMobile,
  isOpen,
  toggleMenu,
  onParticipar,
  token,
}) => {
  const { bgPrimaryTop } = useContext(AppContext);
  return (
    <div className="bgPrimaryTop header-wrapper">
      <HashLink to="/#index">
        <img
          className={`${bgPrimaryTop ? "" : "header-top-logo-primary"} header-top-logo`}
          src={
            isMobile
              ? bgPrimaryTop
                ? "/images/base/logos/pri.webp"
                : "/images/base/logos/sec.webp"
              : bgPrimaryTop
                ? "/images/base/logos/pri-md.webp"
                : "/images/base/logos/sec-md.webp"
          }
          alt="Promoção Aniversário de Prêmios Super A Atacadista"
        />
      </HashLink>

      <div className="header-top-btn-wrapper">
        {token || !isMobile ? (
          <Button
            className={`header-top-btn  ${token ? "header-top-btn-logged" : ""} header-top-btn-login`}
            onClick={onParticipar}
            color={bgPrimaryTop ? "primary" : "secondary"}
          >
            {token
              ? isMobile
                ? "Jogar"
                : "Jogar Balão Premiado"
              : "Cadastrar"}
          </Button>
        ) : null}

        {!token ? (
          <Button
            className={`header-top-btn header-top-btn-cadastrar`}
            onClick={onParticipar}
            color={bgPrimaryTop ? "primary" : "secondary"}
            fill="outline"
          >
            <span className="-mb-0.5">Entrar</span>
            <FaUser />
          </Button>
        ) : null}
        {!isMobile ? (
          <Navigation />
        ) : (
          <Burger isOpen={isOpen} onClick={toggleMenu} />
        )}
      </div>
    </div>
  );
};
