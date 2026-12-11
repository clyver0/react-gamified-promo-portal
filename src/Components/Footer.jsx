import {
  FaFacebook,
  FaGithub,
  FaInstagram,
  FaWhatsapp,
} from "react-icons/fa6";
import { Button } from "./Button";
import { ModalPDF } from "./ModalPDF";
import { useState, useEffect } from "react";

const DEMO_LEGAL_TEXT =
  "Versão de demonstração para portfólio. Os dados exibidos nesta aplicação são fictícios e simulados localmente no navegador.";

export const Footer = () => {
  const isDemoMode = import.meta.env.VITE_DEMO_MODE === "true";
  const [textoLegal, setTextoLegal] = useState(isDemoMode ? DEMO_LEGAL_TEXT : "");
  const url = window.location.hostname;

  useEffect(() => {
    if (isDemoMode) {
      setTextoLegal(DEMO_LEGAL_TEXT);
      return;
    }

    fetch(`https://${url}/public/arquivos/textolegal.txt`)
      .then((res) => (res.ok ? res.text() : ""))
      .then(setTextoLegal)
      .catch(() => setTextoLegal(""));
  }, [isDemoMode, url]);

  const politica = isDemoMode
    ? "/arquivos/politica-privacidade.pdf"
    : `https://${url}/public/arquivos/politica-privacidade.pdf`;
  const regulamento = {
    sorteio: isDemoMode
      ? "/arquivos/regulamento-sorteio.pdf"
      : `https://${url}/public/arquivos/regulamento-sorteio.pdf`,
    valeBrinde: isDemoMode
      ? "/arquivos/regulamento-vale-brinde.pdf"
      : `https://${url}/public/arquivos/regulamento-vale-brinde.pdf`,
  };

  const whatsapp = isDemoMode
    ? "/duvidas/"
    : "https://wa.me/5500000000000";
  const socialLinks = [
    {
      name: "Instagram",
      url: "https://github.com/clyver0/",
      icon: <FaInstagram />,
    },
    {
      name: "Facebook",
      url: "https://github.com/clyver0/",
      icon: <FaFacebook />,
    },
  ];

  return (
    <footer
      // ref={ref}
      className="section-home footer "
    >
      <section className="wrapper-home footer-section ">
        <div className="footer-duvidas">
          <h3 className="footer-duvidas-title">Ficou com dúvidas?</h3>
          <div className="footer-duvidas-wrapper">
            <div className="footer-faq ">
              <p className="footer-suporte-title">
                Tire suas dúvidas em{" "}
                <span className="footer-highlight">nosso FAQ</span>
              </p>

              <Button
                fill="outline"
                color="secondary"
                link="/duvidas/"
                target="_blank"
              >
                Tire suas dúvidas
              </Button>
            </div>
            <div className="footer-suporte ">
              <p className="footer-faq-title">
                Ou entre em contato com{" "}
                <span className="footer-highlight">Nosso Suporte!</span>
              </p>
              <p className="">
                Atendimento de segunda a Sexta-feira das 08:30 às 17h30, exceto
                feriados (horário de Brasília).
              </p>
              <Button
                fill="outline"
                color="primary"
                link={whatsapp}
                target={isDemoMode ? "_self" : "_blank"}
                className="footer-button-whatsapp"
                childrenClass="footer-button-whatsapp-span"
              >
                <span>{isDemoMode ? "0800 000 0000 (Demo)" : "0800 000 0000"}</span> <FaWhatsapp className="" />
              </Button>
            </div>
          </div>
        </div>

        <div className="footer-bottom ">
          <div className="  footer-middle ">
            <div className="footer-logo">
              <p className="footer-logo ">Acesse Nossas Redes</p>
              <div className="footer-social">
                {socialLinks.map((item) => (
                  <Button
                    key={item.name}
                    className="text-3xl"
                    color="secondary"
                    fill="transparent"
                    link={item.url}
                    target="_blank"
                  >
                    {item.icon}
                  </Button>
                ))}
              </div>
            </div>

            <div className=" footer-bottom-buttons  ">
              {regulamento && (
                <ModalPDF
                  title="Regulamento"
                  PdfTitles={["sorteio", "vale-brinde"]}
                  files={[regulamento.sorteio, regulamento.valeBrinde]}
                  color="white"
                />
              )}
              {politica && (
                <ModalPDF
                  title="Política de Privacidade"
                  PdfTitles={["política de privacidade"]}
                  files={[politica]}
                  color="white"
                />
              )}
            </div>

            <div className="footer-logo">
              <p className="">Realização</p>
              <a
                className="flex items-center gap-2 text-white font-bold hover:opacity-80 transition-opacity"
                href="https://github.com/clyver0/"
                target="_blank"
                rel="noreferrer"
              >
                <FaGithub className="text-2xl" />
                <span>Leonardo Florencio</span>
              </a>
            </div>
          </div>
          <p className="footer-texto-legal">{textoLegal}</p>
        </div>
      </section>
    </footer>
  );
};
