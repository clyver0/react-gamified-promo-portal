import { Button } from "../Button";
import { linksInterno } from "../../LinksNavigation";
import { useContext, useState, useEffect } from "react";
import { AppContext } from "../../data/AppContext";
import { Link, useLocation } from "react-router-dom";

export const NavigationLogged = ({ isOpen, onClick }) => {
  const { bgPrimaryTop } = useContext(AppContext);

  const [active, setActive] = useState("");
  const location = useLocation();
  const page = location.pathname;

  useEffect(() => {
    const active = linksInterno.find((link) => link.link === page);
    setActive(active ? active.link : "");
  }, [page]);

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };
  const btnColor = bgPrimaryTop ? "secondary" : "primary";

  return (
    <div
      className={`${
        bgPrimaryTop ? "bg-white" : "bg-secondary-900"
      } header-navigation-logged ${
        isOpen
          ? "max-h-64 opacity-100 translate-y-0 pointer-events-auto"
          : "max-h-0 opacity-0 -translate-y-4 pointer-events-none"
      }  `}
    >
      <div className="header-navigation-logged-wrapper ">
        {linksInterno.map((link, index) => (
          <Button
            link={link.link}
            key={index}
            fill="transparent"
            onClick={onClick}
            color={bgPrimaryTop ? "primary" : "secondary"}
            className={`header-navigation-btn-logged ${
              active === link.link
              ? "opacity-75"
              :""
                // ? btnColor ==="primary"
                //   ? "text-primary-300"
                //   : ""
                // : bgPrimaryTop
                //   ? ""
                //   : ""
            }`}
          >
            {link.name}
          </Button>
        ))}
        <Button
          onClick={() => {
            logout();
          }}
          fill="transparent"
          color={bgPrimaryTop ? "primary" : "secondary"}
          className="header-navigation-btn-sair"
        >
          Sair
        </Button>
      </div>
    </div>
  );
};
