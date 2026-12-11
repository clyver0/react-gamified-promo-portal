import { Button } from "../Button";
import { links } from "../../LinksNavigation";
import { useContext } from "react";
import { AppContext } from "../../data/AppContext";


export const Navigation = ({ onToggle, onClick }) => {
  const { bgPrimaryTop, setBgPrimaryTop } = useContext(AppContext);
  return (
    <div className={`header-navigation `}>
      {links.map((item) => (
        // <a key={item.name} href={item.link}>
        <div key={item.name}>
          <Button link={item.link} onClick={onClick} fill="transparent" color={bgPrimaryTop ? "primary" : "secondary"} className="header-navigation-btn">
            {item.name}
          </Button>
        </div>
        //  </a>
      ))}
    </div>
  );

};
