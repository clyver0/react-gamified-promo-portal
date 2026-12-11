import {
  DEMO_CAMPAIGN,
  DEMO_FAQ,
  DEMO_PRODUCTS,
  DEMO_TOKEN,
  DEMO_WINNERS_INSTANT,
  DEMO_WINNERS_SORTEIO,
  loadDemoState,
  resetDemoState,
  saveDemoState,
} from "./demoData";

const delay = (ms = 240) => new Promise((resolve) => setTimeout(resolve, ms));
const imageBase64Cache = new Map();

async function loadLocalImageAsBase64(path) {
  if (imageBase64Cache.has(path)) {
    return imageBase64Cache.get(path);
  }

  const response = await fetch(path);
  if (!response.ok) {
    return "";
  }
  const buffer = await response.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  const chunkSize = 0x8000;
  let binary = "";
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  const base64 = btoa(binary);
  imageBase64Cache.set(path, base64);
  return base64;
}

function buildResponse(config, data, status = 200, success = true) {
  return {
    data: { success, data },
    status,
    statusText: status === 200 ? "OK" : "Error",
    headers: { "content-type": "application/json" },
    config,
  };
}

function buildError(config, message, status = 400) {
  const error = new Error(message);
  error.config = config;
  error.response = buildResponse(config, { message }, status, false);
  return Promise.reject(error);
}

function parseBody(data) {
  if (!data) return {};
  if (typeof data === "string") {
    try {
      return JSON.parse(data);
    } catch {
      return {};
    }
  }
  return data;
}

function computeTotalSaldo(cupons) {
  const total = cupons.reduce(
    (acc, item) => acc + Number(String(item.valor_total || 0).replace(",", ".")),
    0,
  );
  return total.toFixed(2);
}

function maskEmail(email) {
  const [user = "demo", domain = "portfolio.dev"] = String(email).split("@");
  const visible = user.slice(0, 2);
  return `${visible}***@${domain}`;
}

export async function demoAdapter(config) {
  await delay(240);

  const method = (config.method || "get").toLowerCase();
  const rawUrl = config.url || "";
  const [pathPart, queryPart = ""] = rawUrl.split("?");
  const path = pathPart.replace(/\/+$/, "") || "/";
  const query = new URLSearchParams(queryPart);
  const body = parseBody(config.data);

  // Public endpoints
  if (method === "get" && path === "/campaign") {
    return buildResponse(config, DEMO_CAMPAIGN);
  }

  if (method === "get" && path === "/products") {
    return buildResponse(config, DEMO_PRODUCTS);
  }

  if (method === "get" && path === "/winner") {
    return buildResponse(config, DEMO_WINNERS_SORTEIO);
  }

  if (method === "get" && path === "/winner-instant") {
    return buildResponse(config, DEMO_WINNERS_INSTANT);
  }

  if (method === "get" && path === "/faq") {
    return buildResponse(config, DEMO_FAQ);
  }

  if (method === "post" && path === "/sac") {
    const state = loadDemoState();
    state.sacMessages.push({
      ...body,
      dt_envio: new Date().toISOString(),
    });
    saveDemoState(state);
    return buildResponse(config, { enviado: true });
  }

  if (method === "get" && path === "/branches") {
    return buildResponse(config, []);
  }

  if (method === "get" && path === "/marcas") {
    return buildResponse(config, []);
  }

  if (method === "get" && path === "/industry-banners") {
    return buildResponse(config, []);
  }

  // Auth endpoints
  if (method === "get" && path === "/login") {
    const state = loadDemoState();
    const doc = (query.get("numero_documento") || "").replace(/\D/g, "");
    const cadastrado =
      Boolean(doc) &&
      state.user &&
      doc === String(state.user.numero_documento).replace(/\D/g, "");
    return buildResponse(config, { funcionario: false, cadastrado });
  }

  if (method === "post" && path === "/login") {
    const state = loadDemoState();
    const doc = String(body.numero_documento || "").replace(/\D/g, "");
    if (!state.user || (doc && doc !== String(state.user.numero_documento).replace(/\D/g, ""))) {
      return buildResponse(config, { cadastrado: false });
    }
    return buildResponse(config, { token: DEMO_TOKEN, cadastrado: true });
  }

  if (method === "post" && path === "/recovery") {
    const state = loadDemoState();
    return buildResponse(config, maskEmail(state.user?.email || "demo@portfolio.dev"));
  }

  if (method === "put" && path === "/recovery") {
    return buildResponse(config, { updated: true });
  }

  if (method === "post" && path === "/user") {
    const state = loadDemoState();
    state.user = {
      ...state.user,
      ...body,
      numero_documento: String(body.numero_documento || state.user.numero_documento).replace(/\D/g, ""),
      cependereco: String(body.cependereco || body.cep || state.user.cependereco).replace(/\D/g, ""),
      receberMensagens: body.receberMensagens ? "1" : "0",
    };
    saveDemoState(state);
    return buildResponse(config, { token: DEMO_TOKEN });
  }

  // Protected endpoints
  if (method === "get" && path === "/user") {
    const state = loadDemoState();
    return buildResponse(config, state.user);
  }

  if (method === "put" && path === "/user") {
    const state = loadDemoState();
    state.user = {
      ...state.user,
      ...body,
      cependereco: String(body.cependereco || body.cep || state.user.cependereco).replace(/\D/g, ""),
      receberMensagens: body.receberMensagens ? "1" : "0",
    };
    saveDemoState(state);
    return buildResponse(config, { token: DEMO_TOKEN });
  }

  if (method === "delete" && path === "/user") {
    resetDemoState();
    return buildResponse(config, { deleted: true });
  }

  if (method === "put" && path === "/password") {
    return buildResponse(config, { token: DEMO_TOKEN });
  }

  if (method === "get" && path === "/coupon") {
    const state = loadDemoState();
    const saldoTotal = computeTotalSaldo(state.cupons);
    return buildResponse(config, {
      cupons: state.cupons,
      saldo: {
        saldo: saldoTotal,
        chances: state.chances,
      },
      sorte: state.sorte,
      valor_total_pedidos: saldoTotal,
    });
  }

  if (method === "post" && path === "/coupon") {
    const state = loadDemoState();
    const codigo = String(body.codigo || "").trim().toUpperCase();

    if (!/^[A-Z]{17}$/.test(codigo)) {
      return buildError(
        config,
        "Pin-code inválido. Informe um código com 17 letras (ou use o botão 'Preencher Pin-code demo').",
      );
    }

    const exists = state.cupons.some((c) => c.codigo === codigo);
    if (exists) {
      return buildError(config, "Este Pin-code já foi cadastrado anteriormente.");
    }

    const stores = [
      { nome: "Super A Atacadista — Florianópolis", cnpj: "11222333000181" },
      { nome: "Super A Atacadista — Joinville", cnpj: "11222333000262" },
      { nome: "Super A Atacadista — Blumenau", cnpj: "11222333000343" },
      { nome: "Super A Atacadista — Itajaí", cnpj: "11222333000424" },
    ];
    const store = stores[state.cupons.length % stores.length];
    const valorCompra = (165 + Math.floor(Math.random() * 210) + Math.random()).toFixed(2);
    const today = new Date().toISOString().slice(0, 10);

    const novoCupom = {
      codigo,
      valor_total: valorCompra,
      nome_filial: store.nome,
      cnpj_filial: store.cnpj,
      dt_emissao: today,
      dt_cadastro: today,
      total_produtos_participantes: 2 + (state.cupons.length % 4),
    };

    state.cupons.unshift(novoCupom);
    const nextNum1 = 10000000 + Math.floor(Math.random() * 89999999);
    const nextNum2 = 10000000 + Math.floor(Math.random() * 89999999);
    state.sorte.push(nextNum1, nextNum2);
    state.chances += 1;
    saveDemoState(state);

    return buildResponse(config, {
      cupom: novoCupom,
      chances_disponiveis: state.chances,
    });
  }

  if (method === "get" && path === "/game") {
    const state = loadDemoState();
    return buildResponse(config, {
      chances_disponiveis: state.chances,
    });
  }

  if (method === "post" && path === "/game") {
    const state = loadDemoState();
    if (state.chances <= 0) {
      return buildError(config, "Você não possui mais chances disponíveis. Cadastre um novo cupom!");
    }

    state.chances -= 1;
    const isWin = state.gamePlayCount % 2 === 0;
    state.gamePlayCount += 1;

    if (isWin) {
      const codeSuffix = String(state.awards.length + 1).padStart(2, "0");
      state.awards.unshift({
        desc_premio: "150",
        vale_compras: `SUPERA-150-DEMO${codeSuffix}`,
        dt_premio: new Date().toISOString().slice(0, 10),
      });
    }

    saveDemoState(state);

    const modalImagePath = isWin
      ? "/gameficacao/molde_semborda_ganhou.png"
      : "/gameficacao/molde_semborda_naoganhou.png";
    const modal = await loadLocalImageAsBase64(modalImagePath);

    return buildResponse(config, {
      chances_disponiveis: state.chances,
      premio: isWin,
      modal,
    });
  }

  if (method === "get" && path === "/award") {
    const state = loadDemoState();
    return buildResponse(config, state.awards);
  }

  return buildError(config, `Endpoint não implementado no modo demo: ${method.toUpperCase()} ${path}`, 404);
}
