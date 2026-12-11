import { Button } from "../Button";
import { BtnCsat } from "../BtnCsat";
import { useContext } from "react";
import { AppContext } from "../../data/AppContext";
import { useIsMobile } from "../../data/useIsMobile";

export const BottomBar = () => {
  // const token = true;
  const { isMobile } = useIsMobile(768);

  const { bgPrimaryBottom, setBgPrimaryBottom } = useContext(AppContext);
  const { bgPrimaryTop, setBgPrimaryTop } = useContext(AppContext);

  const token = localStorage.getItem("token");

  if (isMobile)
    return (
      <div className={`bottom-bar`}>
        <div className={`bottom-bar-wrapper ${bgPrimaryBottom ? "bottom-bar-wrapper-primary" : "bottom-bar-wrapper-secondary"}`}>
          <Button
            icon={true}
            color={bgPrimaryBottom ? "primary" : "secondary"}
            className="bottom-bar-btn"
            fill="solid"
            link={token ? "/meus-cupons/" : "/login/"}
            target="_self"
          >
            {token ? "JOGAR" : "CADASTRAR"}
          </Button>
        </div>
      </div>
    );
};
