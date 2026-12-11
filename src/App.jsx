import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { CookieModal } from "./Components/CookieModal.jsx";
import { Footer } from "./Components/Footer.jsx";
import { Header } from "./Components/Header/Header.jsx";
import { ScrollToTop } from "./Components/ScrollToTop.jsx";
import { titlePages } from "./data/titlePages.js";
import { BannerIndustria } from "./Components/BannerIndustriaSwiper.jsx";
import { BtnCsat } from "./Components/BtnCsat.jsx";
import { Construct } from "./Components/Construct/Construct.jsx";
import { AppProvider } from "./data/AppContext.jsx";
import { routeLinks } from "./Routes.jsx";
import api from "./services/api.js";
import { Loading } from "./Components/Loading.jsx";
import { DemoBanner } from "./Components/DemoBanner.jsx";

function App() {
  const linksInternos = routeLinks
    .filter((i) => i.path !== "/")
    .map((i) => i.path);

  const location = useLocation();
  const token = localStorage.getItem("token");
  const isDemoMode = import.meta.env.VITE_DEMO_MODE === "true";
  const pwdToken = import.meta.env.VITE_CONSTRUCT_PWD || "";
  const [campaignReady, setCampaignReady] = useState(false);
  const [data, setData] = useState([]);

  //   const isInternalPage = [
  //   "/meus-cupons/",
  //   "/minhas-metas/",
  //   "/roleta/",
  //   "/meus-premios/",
  //   "/meus-dados/",
  //   "/alterar-senha/",
  //   "/cadastrar-cupons/",
  //   "/game/",
  //   "/ganhadores/",
  //   "/produtos-participantes/",
  //   "/redes-participantes/",
  //   "/duvidas/",
  //   "/contato/",
  //   "/login/",
  //   "/cadastrar/",
  //   "/precadastro/",
  //   "/excluir-dados/",
  //   "/recuperar-senha/",
  // ].some((path) => location.pathname.startsWith(path));

  const isInternalPage = [...linksInternos].some((path) =>
    location.pathname.startsWith(path),
  );

  const isPrimaryPage = ["/game/", "/meus-premios/"].some((path) =>
    location.pathname.startsWith(path),
  );

  useEffect(() => {
    api
      .get("/campaign")
      .then((data) => {
        setData(data);
        setCampaignReady(true);
      })
      .catch(() => setCampaignReady(true));
  }, []);

  const dtInicioCampanha = data.data_inicio_construct
    ? new Date(data.data_inicio_construct.replaceAll("-", "/") + " 00:00:00")
    : null;

  const dateDay = dtInicioCampanha ? dtInicioCampanha.getDate() : null;
  const dateMonth = dtInicioCampanha ? dtInicioCampanha.getMonth() : null;
  const dateYear = dtInicioCampanha ? dtInicioCampanha.getFullYear() : null;
  const currentDate = new Date();

  useEffect(() => {
    if (isDemoMode || !pwdToken) return;

    const storedPwd = localStorage.getItem("pwd");
    if (storedPwd !== pwdToken) {
      const hostname = window.location.hostname;
      if (hostname.includes("localhost")) {
        localStorage.setItem("pwd", pwdToken);
        window.location.reload();
        return;
      }

      const urlParams = new URLSearchParams(window.location.search);
      const pwdParam = urlParams.get("pwd");
      if (pwdParam) {
        localStorage.setItem("pwd", pwdParam);
        if (pwdParam === pwdToken) {
          window.location.reload();
        }
      }
    }
  }, [isDemoMode, pwdToken]);

  useEffect(() => {
    const currentPage = titlePages.find(
      (item) => item.path === location.pathname,
    );
    if (currentPage?.title) {
      document.title = currentPage.title;
    }
  }, [location]);

  if (!campaignReady) {
    return (
      <div className="h-screen w-screen flex justify-center itens-center  ">
        <Loading className={"self-center"} />
      </div>
    );
  } else if (
    !isDemoMode &&
    pwdToken &&
    localStorage.getItem("pwd") !== pwdToken &&
    dtInicioCampanha &&
    currentDate < dtInicioCampanha
  ) {
    return (
      <Construct
        targetDay={dateDay}
        targetMonth={dateMonth}
        targetYear={dateYear}
      />
    );
  }
  return (
    <>
      <AppProvider>
        <Header />
        <div className="flex flex-col-reverse">
          <Footer />
          <ScrollToTop />
          <CookieModal />
          <DemoBanner />

          {isInternalPage ? (
            <>
              {/* {token && <BtnCsat />} */}
              <main
                className={`min-h-screen   flex flex-col-reverse -space-y-20 `}
              >
                <div
                  className={`wrapper-internas ${
                    !isPrimaryPage ? " bg-secondary shadow-none" : "bg-primary"
                  }`}
                >
                  <section
                    className={` section-internas  ${token ? "md:pt-48" : ""}`}
                  >
                    <Outlet />
                  </section>
                </div>

                <div />
              </main>
            </>
          ) : (
            <Outlet />
          )}
        </div>
      </AppProvider>
    </>
  );
}

export default App;
