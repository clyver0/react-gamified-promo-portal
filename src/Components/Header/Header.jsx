import { useState } from "react";
import { useNavigate } from "react-router";
import { HeaderTop } from "./HeaderTop";
import { Navigation } from "./Navigation";
import { useIsMobile } from "../../data/useIsMobile";
import { NavigationLogged } from "./NavigationLogged";
import { useContext } from "react";
import { AppContext } from "../../data/AppContext";

export const Header = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const { isMobile } = useIsMobile(768);

  const token = localStorage.getItem("token");
  // const token = true;

  const { bgPrimaryTop, setBgPrimaryTop } = useContext(AppContext);

  const handleParticipar = () => {
    navigate(token ? "/meus-cupons/" : "/login/");
  };

  const toggleMenu = () => setIsOpen((prev) => !prev);

  return (
    <nav className="header-nav">
      <main
        className={`header-main  ${bgPrimaryTop ? "header-main-primary " : "header-main-secondary "
          }  transition-all ${token
            ? isOpen
              ? "rounded-b-none md:rounded-b-none md:rounded-br-none  "
              : "rounded-b-2xl md:rounded-b-none"
            : isOpen
              ? "rounded-b-xl md:rounded-b-2xl"
              : "rounded-b-xl md:rounded-b-2xl"
          }`}
      >
        <HeaderTop
          isMobile={isMobile}
          isOpen={isOpen}
          onParticipar={handleParticipar}
          toggleMenu={toggleMenu}
          token={token}
        />

        {isMobile && (
          <div
            className={`
      overflow-hidden transition-all duration-300
      ${isOpen
                ? "max-h-64 opacity-100 translate-y-0 pointer-events-auto"
                : "max-h-0 opacity-0 -translate-y-4 pointer-events-none"
              }
    `}
          >
            <Navigation
              onClick={() => setIsOpen(false)}
              onToggle={() => setIsOpen(false)}
            />
          </div>
        )}
      </main>
      {token && (
        <NavigationLogged
          onClick={() => setIsOpen(false)}
          isOpen={isMobile ? isOpen : true}
        />
      )}
    </nav>
  );
};
