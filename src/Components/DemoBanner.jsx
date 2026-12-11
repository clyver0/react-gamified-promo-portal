import { DEMO_TOKEN, resetDemoState } from "../mocks/demoData";

export const DemoBanner = () => {
  const isDemoMode = import.meta.env.VITE_DEMO_MODE === "true";
  if (!isDemoMode) return null;

  const isLogged = Boolean(localStorage.getItem("token"));

  const handleDemoLogin = () => {
    localStorage.setItem("token", DEMO_TOKEN);
    window.location.href = "/meus-cupons/";
  };

  const handleReset = () => {
    resetDemoState();
    window.location.reload();
  };

  return (
    <div
      role="status"
      aria-label="Controles do modo demonstração"
      className="fixed bottom-3 left-3 z-50 flex flex-wrap items-center gap-2 rounded-xl border border-white/20 bg-slate-900/90 px-3 py-2 text-xs text-white shadow-lg backdrop-blur-md"
    >
      <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-500/20 px-2 py-0.5 font-bold text-emerald-300">
        <span className="h-2 w-2 rounded-full bg-emerald-400" />
        Modo Portfólio
      </span>

      {!isLogged && (
        <button
          type="button"
          onClick={handleDemoLogin}
          className="cursor-pointer rounded-md bg-emerald-500 px-2.5 py-1 font-bold text-slate-950 transition hover:bg-emerald-400"
        >
          Entrar como Demo
        </button>
      )}

      <button
        type="button"
        onClick={handleReset}
        className="cursor-pointer rounded-md border border-white/25 bg-white/10 px-2.5 py-1 font-semibold text-white transition hover:bg-white/20"
      >
        Resetar dados
      </button>
    </div>
  );
};
