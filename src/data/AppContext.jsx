import { createContext, useState, useEffect, useMemo } from "react";
import { useLocation } from "react-router-dom";

export const AppContext = createContext();

export const activeLinks = [
  "/game/",
  "/meus-premios/",
];

export function AppProvider({ children }) {
  const [bgPrimaryTop, setBgPrimaryTop] = useState(false);
  const [bgPrimaryBottom, setBgPrimaryBottom] = useState(false);

  const location = useLocation();

  useEffect(() => {
    const normalizedPath = location.pathname.endsWith("/")
      ? location.pathname
      : `${location.pathname}/`;
    const isActive = activeLinks.some((path) =>
      normalizedPath.startsWith(path),
    );

    setBgPrimaryTop(isActive);
    setBgPrimaryBottom(isActive);
  }, [location.pathname]);


  

  return (
    <AppContext.Provider value={{         bgPrimaryBottom,
        setBgPrimaryBottom,
        bgPrimaryTop,
        setBgPrimaryTop, }}>
      {children}
    </AppContext.Provider>
  );
}
