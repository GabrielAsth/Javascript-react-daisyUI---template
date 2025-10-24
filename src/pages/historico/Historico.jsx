// Adicionamos useRef e useEffect para controlar o modal
import { useMemo, useState, useRef, useEffect } from "react";
// Removemos a importação do ModalConsulta
// import ModalConsulta from "../../components/ModalConsulta/ModalConsulta";

// Mock inicial – (sem alterações)
const MOCK = [
  {
    id: "1",
    tipo: "CPF",
    documento: "12345678901",
    nome: "Fulano de Tal",
    dataHora: "10/10/2025 14:32",
    detalhes: { score: 726, situacao: "regular" },
  },
  {
    id: "2",
    tipo: "CNPJ",
    documento: "11122233344455",
    nome: "Empresa Exemplo LTDA",
    dataHora: "09/10/2025 09:05",
    detalhes: { cnae: "62.01-5-01", situacao: "ativa" },
  },
  {
    id: "3",
    tipo: "Veicular",
    documento: "ABC1D23",
    dataHora: "08/10/2025 18:20",
    detalhes: { renavam: "00998877666", multas: 0 },
  },
];

export default function HistoricoPage() {
  // Estados (sem alterações)
  const [q, setQ] = useState("");
  const [selected, setSelected] = useState(null); // objeto consulta
  const [open, setOpen] = useState(false);

  // Lógica de filtro (sem alterações)
  const list = useMemo(() => {
    if (!q.trim()) return MOCK;
    const t = q.toLowerCase();
    return MOCK.filter((it) =>
      [it.tipo, it.documento, it.nome, it.dataHora]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(t)
    );
  }, [q]);

  // Função de abrir (sem alterações)
  function openConsulta(it) {
    setSelected(it);
    setOpen(true);
  }

  // A função 'closeModal' não é mais necessária,
  // podemos chamar setOpen(false) diretamente.

  // Função de exportar (sem alterações)
  function exportPDF(consulta) {
    console.log("Exportar PDF:", consulta);
    // aqui depois entra a rotina real de exportar
  }

  // Data (sem alterações)
  const today = new Date().toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  // --- Controlo do Modal daisyUI (NOVO) ---
  const modalRef = useRef(null);
  useEffect(() => {
    if (open) {
      modalRef.current?.showModal();
    } else {
      modalRef.current?.close();
    }
  }, [open]);

  return (
    <div className="p-4">
      {/* Filtro + data */}
      {/* Usamos 'gap-2' e 'input-sm' para um visual mais compacto */}
      <div className="bg-slate-700/70 rounded-xl px-4 py-3 mb-4 flex items-center gap-2">
        <span className="text-sm opacity-80">{today}</span>
        <span className="opacity-60 hidden sm:inline">&gt;</span>
        
        {/* Input atualizado com classes daisyUI */}
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Filtrar por nome, documento, tipo…"
          // Adicionamos .input .input-sm (pequeno) .input-bordered
          className="input input-sm input-bordered w-full max-w-xs ml-auto bg-slate-800 border-slate-600"
        />
      </div>

      {/* Lista (sem alterações, o estilo já estava bom) */}
      {list.length === 0 ? (
        <div className="text-center text-slate-300 py-8">
          Nenhuma consulta encontrada.
        </div>
      ) : (
        <div className="space-y-3">
          {list.map((it) => (
            <button
              key={it.id}
              onClick={() => openConsulta(it)}
              // Esta classe de botão estilizado como card está ótima!
              // Adicionamos 'transition-all' para suavizar o hover
              className="w-full text-left bg-slate-700 hover:bg-slate-600 rounded-xl p-4 flex justify-between shadow border border-slate-700 transition-all"
            >
              <div className="flex flex-col gap-1"> {/* Adicionado gap-1 para espaçamento */}
                <span>
                  <b>{it.tipo}:</b> {it.documento}
                </span>
                {it.nome && (
                  <span>
                    <b>Nome:</b> {it.nome}
                  </span>
                )}
                <span className="text-xs text-slate-300">
                  <b>Data/Hora:</b> {it.dataHora}
                </span>
              </div>
              <div aria-hidden className="opacity-60 text-2xl self-center">
                › {/* Seta mais moderna */}
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Modal de consulta (NOVO - copiado de Inicio.jsx e adaptado) */}
      {/* Substituímos <ModalConsulta ... /> por este bloco */}
      <dialog 
        ref={modalRef} 
        className="modal" 
        // Quando o modal fecha (ESC), atualizamos o estado
        onClose={() => setOpen(false)}
      >
        <div className="modal-box w-11/12 max-w-lg bg-slate-800 text-white">
          {/* Lemos os dados do estado 'selected' */}
          {selected && (
            <>
              <h3 className="font-bold text-lg mb-4">
                Resultado da Consulta: {selected.tipo}
              </h3>
              
              <div className="divider divider-neutral my-1">Informações</div>
              
              <div className="space-y-2 text-sm">
                <p><strong>Documento:</strong> {selected.documento}</p>
                {/* Verificamos se 'nome' existe no item selecionado */}
                {selected.nome && (
                  <p><strong>{selected.tipo === 'CPF' ? 'Nome' : 'Razão Social'}:</strong> {selected.nome}</p>
                )}
                <p><strong>Data/Hora:</strong> {selected.dataHora}</p>
              </div>

              <div className="divider divider-neutral my-4">Detalhes da Consulta</div>
              
              <pre className="bg-slate-900 p-3 rounded-md text-xs whitespace-pre-wrap overflow-x-auto">
                {JSON.stringify(selected.detalhes, null, 2)}
              </pre>

              <div className="modal-action mt-6">
                <button
                  className="btn btn-primary"
                  onClick={() => exportPDF(selected)}
                >
                  Exportar PDF
                </button>
                <button 
                  className="btn btn-ghost"
                  onClick={() => setOpen(false)} // Chama setOpen(false) diretamente
                >
                  Fechar
                </button>
              </div>
            </>
          )}
          {/* Fallback caso 'selected' seja nulo */}
          {!selected && <p>A carregar dados da consulta...</p>}
        </div>

        {/* Backdrop para fechar ao clicar fora */}
        <form method="dialog" className="modal-backdrop">
          <button onClick={() => setOpen(false)}>close</button>
        </form>
      </dialog>
    </div>
  );
}