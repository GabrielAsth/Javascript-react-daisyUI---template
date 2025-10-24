import { useState, useRef, useEffect } from 'react';
import Navbar from '../../components/navbar/Navbar';

function InicioPage() {
  // --- Estados da Página (sem alterações) ---
  const [activeFilter, setActiveFilter] = useState('todos');
  const [cpf, setCpf] = useState('');
  const [cnpj, setCnpj] = useState('');
  const [placa, setPlaca] = useState('');
  const [open, setOpen] = useState(false);
  const [consulta, setConsulta] = useState(null);

  // --- Lógica de Negócio (sem alterações) ---
  const cpfDigits = cpf.replace(/\D/g, "");
  const cnpjDigits = cnpj.replace(/\D/g, "");
  const placaSan = placa.toUpperCase().replace(/[^A-Z0-9]/g, "");

  const validCPF = cpfDigits.length === 11;
  const validCNPJ = cnpjDigits.length === 14;
  const validPlaca = placaSan.length >= 7;

  function nowBR() {
    return new Date().toLocaleString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  function abrirModalConsulta(payload) {
    setConsulta(payload);
    setOpen(true);
  }

  async function handleConsultar(tipo) {
    if (tipo === "cpf" && !validCPF) return;
    if (tipo === "cnpj" && !validCNPJ) return;
    if (tipo === "veicular" && !validPlaca) return;

    const base = {
      dataHora: nowBR(),
      detalhes: { exemplo: "substitua por dados reais" },
    };

    if (tipo === "cpf") {
      abrirModalConsulta({
        ...base,
        tipo: "CPF",
        documento: cpfDigits,
        nome: "Nome do consumidor (mock)",
      });
      return;
    }

    if (tipo === "cnpj") {
      abrirModalConsulta({
        ...base,
        tipo: "CNPJ",
        documento: cnpjDigits,
        nome: "Razão Social (mock)",
        detalhes: { cnae: "62.01-5-01", ...base.detalhes },
      });
      return;
    }

    abrirModalConsulta({
      ...base,
      tipo: "Veicular",
      documento: placaSan,
      detalhes: { renavam: "00998877666", multas: 0, ...base.detalhes },
    });
  }

  function onExportPDF(data) {
    console.log("Exportar PDF (Inicio):", data);
    // aqui entra sua rotina de PDF (jspdf/pdfmake/servidor)
  }

  // --- Controlo do Modal daisyUI ---
  // Referência para o <dialog>
  const modalRef = useRef(null);

  // Usamos useEffect para controlar programaticamente o modal (abrir/fechar)
  // quando o nosso estado 'open' mudar.
  useEffect(() => {
    if (open) {
      modalRef.current?.showModal(); 
    } else {
      modalRef.current?.close(); 
    }
  }, [open]);


  return (
    <div className="p-4">
      <h2 id="saudacao" className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent">
        Olá, [Nome do Usuário]!
      </h2>
      <div className="card bg-slate-700 text-white mb-6 shadow-xl">
        <div className="card-body items-center text-center p-6">
          <h2 className="card-title text-lg">Escolha o tipo de consulta:</h2>
          
          <div className="join w-full max-w-md grid grid-cols-2 sm:grid-cols-4 gap-px mt-4">
            <button
              // Usamos lógica ternária para aplicar a cor de fundo azul quando ativo
              className={`join-item btn text-white  ${activeFilter === 'todos' ? 'bg-blue-600 border-blue-600' : 'btn-ghost'}`}
              onClick={() => setActiveFilter('todos')}
            >
              Todos
            </button>
            <button
              className={`join-item btn text-white ${activeFilter === 'cpf' ? 'bg-blue-600 border-blue-600' : 'btn-ghost'}`}
              onClick={() => setActiveFilter('cpf')}
            >
              CPF
            </button>
            <button
              className={`join-item btn text-white ${activeFilter === 'cnpj' ? 'bg-blue-600 border-blue-600' : 'btn-ghost'}`}
              onClick={() => setActiveFilter('cnpj')}
            >
              CNPJ
            </button>
          </div>
        </div>
      </div>

      {/* Container dos Blocos de Consulta */}
      <div className="space-y-6" id="blocosConsultas">
        {/* Os blocos de consulta agora também são .card de daisyUI 
          para manter a consistência.
        */}
        
        {/* CPF */}
        {(activeFilter === "todos" || activeFilter === "cpf") && (
          <div className="card bg-slate-700 border border-blue-400 shadow-lg">
            <div className="card-body p-4">
              <h2 className="card-title text-xl mb-3">
                Acerta Essencial Positivo 01 — Consulta CPF
              </h2>
              <div className="space-y-3">
                {/* Adicionamos as classes .input .input-bordered de daisyUI
                */}
                <input
                  type="text"
                  inputMode="numeric"
                  placeholder="Digite o CPF (somente números)"
                  value={cpf}
                  onChange={(e) => setCpf(e.target.value.replace(/\D/g, ""))}
                  // As classes de fundo e borda originais são mantidas
                  className="input input-bordered w-full bg-slate-800 border-slate-600"
                  autoComplete="off"
                />
                {/* Adicionamos a classe .btn de daisyUI e mantemos as cores personalizadas
                */}
                <button
                  onClick={() => handleConsultar("cpf")}
                  disabled={!validCPF}
                  className="btn w-full bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-50 border-none"
                >
                  Consultar CPF
                </button>
              </div>
            </div>
          </div>
        )}

        {/* CNPJ */}
        {(activeFilter === "todos" || activeFilter === "cnpj") && (
          <div className="card bg-slate-700 border border-blue-400 shadow-lg">
            <div className="card-body p-4">
              <h2 className="card-title text-xl mb-3">
                ON LINE + SCORE PJ — Consulta CNPJ
              </h2>
              <div className="space-y-3">
                <input
                  type="text"
                  inputMode="numeric"
                  placeholder="Digite o CNPJ (somente números)"
                  value={cnpj}
                  onChange={(e) => setCnpj(e.target.value.replace(/\D/g, ""))}
                  className="input input-bordered w-full bg-slate-800 border-slate-600"
                  autoComplete="off"
                />
                <button
                  onClick={() => handleConsultar("cnpj")}
                  disabled={!validCNPJ}
                  className="btn w-full bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-50 border-none"
                >
                  Consultar CNPJ
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <dialog 
        ref={modalRef} 
        className="modal" 
        onClose={() => setOpen(false)}
      >
        <div className="modal-box w-11/12 max-w-lg bg-slate-800 text-white">
          {/* Renderizamos o conteúdo apenas se a 'consulta' existir */}
          {consulta && (
            <>
              <h3 className="font-bold text-lg mb-4">
                Resultado da Consulta: {consulta.tipo}
              </h3>
              
              {/* Usamos .divider de daisyUI */}
              <div className="divider divider-neutral my-1">Informações</div>
              
              <div className="space-y-2 text-sm">
                <p><strong>Documento:</strong> {consulta.documento}</p>
                <p><strong>{consulta.tipo === 'CPF' ? 'Nome' : 'Razão Social'}:</strong> {consulta.nome}</p>
                <p><strong>Data/Hora:</strong> {consulta.dataHora}</p>
              </div>

              <div className="divider divider-neutral my-4">Detalhes da Consulta</div>
              
              {/* Mostramos os detalhes (mock) num bloco de código */}
              <pre className="bg-slate-900 p-3 rounded-md text-xs whitespace-pre-wrap overflow-x-auto">
                {JSON.stringify(consulta.detalhes, null, 2)}
              </pre>

              {/* Ações do Modal */}
              <div className="modal-action mt-6">
                <button
                  className="btn btn-primary" // Botão primário para a ação principal
                  onClick={() => onExportPDF(consulta)}
                >
                  Exportar PDF
                </button>
                <button 
                  className="btn btn-ghost" // Botão "fantasma" para fechar
                  onClick={() => setOpen(false)}
                >
                  Fechar
                </button>
              </div>
            </>
          )}
          {/* Fallback caso 'consulta' seja nulo */}
          {!consulta && <p>A carregar dados da consulta...</p>}
        </div>

        {/* Isto permite fechar o modal clicando fora da caixa (no backdrop)
          É uma boa prática de UX.
        */}
        <form method="dialog" className="modal-backdrop">
          <button onClick={() => setOpen(false)}>close</button>
        </form>
      </dialog>

      <Navbar />
    </div>
  );
}

export default InicioPage;