import { useEffect } from "react";

export default function ModalConsulta({ open, onClose, consulta, onExport }) {
  // fechar com ESC
  useEffect(() => {
    function onKey(e) { if (e.key === "Escape") onClose?.(); }
    if (open) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center"
      aria-modal="true"
      role="dialog"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Conteúdo */}
      <div className="relative w-full sm:max-w-2xl sm:rounded-xl bg-slate-800 border border-slate-700 p-4 sm:p-6 shadow-lg">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              Detalhes da Consulta
            </h2>
            {consulta?.dataHora && (
              <p className="text-xs text-slate-300 mt-1">{consulta.dataHora}</p>
            )}
          </div>
          <button
            onClick={onClose}
            className="ml-4 rounded-md p-2 hover:bg-slate-700"
            aria-label="Fechar modal"
            title="Fechar"
          >
            ✕
          </button>
        </div>

        {/* Corpo */}
        <div className="space-y-2 text-sm sm:text-base text-white">
          <div><b>Tipo:</b> {consulta?.tipo ?? "-"}</div>
          <div><b>Documento/Placa:</b> {consulta?.documento ?? "-"}</div>
          {consulta?.nome && <div><b>Nome/Razão:</b> {consulta.nome}</div>}

          {/* Bloco de detalhes livres */}
          {consulta?.detalhes && (
            <div className="mt-3">
              <b>Detalhes</b>
              <pre className="mt-2 bg-slate-900 border border-slate-700 rounded-lg p-3 overflow-auto text-xs">
                {JSON.stringify(consulta.detalhes, null, 2)}
              </pre>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-6 flex justify-end">
          <button
            onClick={() => onExport?.(consulta)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
          >
            Exportar PDF
          </button>
        </div>
      </div>
    </div>
  );
}
