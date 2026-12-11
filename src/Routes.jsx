import { Duvidas } from "./Components/home/Duvidas.jsx";
import { Contato } from "./Components/Duvidas/Contato.jsx";
import { AlterarSenha } from "./pages/AlterarSenha.jsx";
import { Cadastrar } from "./pages/Cadastrar.jsx";
import { CadastrarCupons } from "./pages/CadastrarCupons.jsx";
import { ExcluirDados } from "./pages/ExcluirDados.jsx";
import { Gameficacao } from "./pages/Gameficacao.jsx";
import { Homepage } from "./pages/Homepage";
import { Login } from "./pages/Login.jsx";
import { MeusCupons } from "./pages/MeusCupons.jsx";
import { MinhasMetas } from "./pages/MinhasMetas.jsx";
import { MeusDados } from "./pages/MeusDados.jsx";
import { MeusPremios } from "./pages/MeusPremios.jsx";
import { ProdutosParticipantes } from "./pages/ProdutosParticipantes.jsx";
import { RecuperarSenha } from "./pages/RecuperarSenha.jsx";
import { RedesParticipantes } from "./pages/RedesParticipantes.jsx";
import { PreCadastro } from "./pages/PreCadastro.jsx";
import { Ganhadores } from "./Components/home/Ganhadores.jsx";

export const routeLinks = [
  {
    name: "Início",
    path: "/",
    element: <Homepage />,
  },
  {
    name: "Produtos Participantes",
    path: "/produtos-participantes/:marca?",
    element: <ProdutosParticipantes />,
    menu: "public",
  },
  {
    name: "Login",
    path: "/login/",
    element: <Login />,
  },
  {
    name: "Cadastrar",
    path: "/cadastrar/",
    element: <Cadastrar />,
  },
  {
    name: "Pré-Cadastro",
    path: "/precadastro/",
    element: <PreCadastro />,
  },
  {
    name: "Dúvidas",
    path: "/duvidas/",
    element: <Duvidas />,
    menu: "public",
  },

  {
    name: "Cadastrar Cupons",
    path: "/cadastrar-cupons/",
    element: <CadastrarCupons />,
    menu: "logged",
  },
  {
    name: "Meus Cupons",
    path: "/meus-cupons/",
    element: <MeusCupons />,
    menu: "logged",
  },
  // {
  //   path: "/minhas-metas/",
  //   element: <MinhasMetas />,
  //   internal: true,
  // },
  {
    name: "Alterar Senha",
    path: "/alterar-senha/",
    element: <AlterarSenha />,
    menu: "logged",
  },
  {
    name: "Meus Dados",
    path: "/meus-dados/",
    element: <MeusDados />,
    menu: "logged",
  },
  {
    name: "Meus Prêmios",
    path: "/meus-premios/",
    element: <MeusPremios />,
    menu: "logged",
  },
  {
    name: "Balão Premiado",
    path: "/game/",
    element: <Gameficacao />,
    menu: "logged",
  },
  {
    name: "Recuperar Senha",
    path: "/recuperar-senha/:token/",
    element: <RecuperarSenha />,
  },
  {
    path: "/excluir-dados/",
    element: <ExcluirDados />,
  },
  // {
  //   name: "Redes Participantes",
  //   path: "/redes-participantes/",
  //   element: <RedesParticipantes />,
  //   internal: true,
  // },
  {
    name: "Ganhadores",
    path: "/ganhadores/",
    element: <Ganhadores />,
  },
  {
    name: "Como Participar",
    path: "/#como-participar",
    home: true,
  },
  {
    name: "Prêmios",
    path: "/#premios",
    home: true,
  },
  {
    name: "Marcas Participantes",
    path: "/#marcas-participantes",
    home: true,
  },

  {
    name: "Produtos Participantes",
    path: "/produtos-participantes/",
    home: true,
  },
  {
    name: "Ganhadores",
    path: "/ganhadores/",
    home: true,
  },
  {
    name: "Dúvidas",
    path: "/duvidas/",
    home: true,
  },
];

