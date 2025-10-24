import { useState, useRef, useEffect } from "react";

const api = {
  // Chamadas reais do backend
  async fetchProfile() {
    // mock inicial
    return {
      nome: "Fulano de Tal",
      email: "fulano@empresa.com",
      telefone: "(11) 99999-0000",
      empresa: "Empresa Exemplo LTDA",
      documento: "12.345.678/0001-99",
    };
  },
  async updateProfile(data) {
    console.log("UPDATE PROFILE (mock):", data);
    return { ok: true };
  },
  async changePassword({ atual, nova }) {
    console.log("CHANGE PASSWORD (mock):", { atual, nova });
    // Delay 1 segundo
    await new Promise(resolve => setTimeout(resolve, 1000));
    return { ok: true };
  },
  async logout() {
    console.log("LOGOUT (mock)");
    // redirecionar depois que integrar auth
  },
};

export default function PerfilPage() {
  const [loaded, setLoaded] = useState(false);
  const [saving, setSaving] = useState(false);
  const [showPwd, setShowPwd] = useState(false);

  const [form, setForm] = useState({
    nome: "",
    email: "",
    telefone: "",
    empresa: "",
    documento: "",
  });

  // Estados para o Modal de Alterar Senha
  const [senhaAtual, setSenhaAtual] = useState("");
  const [novaSenha, setNovaSenha] = useState("");
  const [pwdSaving, setPwdSaving] = useState(false); // Estado de loading do modal

  // Controlo do Modal de Senha  
  const modalSenhaRef = useRef(null);
  useEffect(() => {
    if (showPwd) {
      modalSenhaRef.current?.showModal();
    } else {
      modalSenhaRef.current?.close();
    }
  }, [showPwd]);


  // Carregamento de Dados 
  // Usamos useEffect para carregar os dados apenas uma vez,
  // quando o componente é montado.
  useEffect(() => {
    api.fetchProfile().then((p) => {
      setForm(p);
      setLoaded(true);
    });
  }, []); // O array vazio [] garante que isto só executa 1 vez.


  function onChange(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function onSalvar() {
    setSaving(true);
    try {
      await api.updateProfile({
        nome: form.nome,
        telefone: form.telefone,
        empresa: form.empresa,
        documento: form.documento,
      });
      // Adicionar feedback de sucesso (ex: toast)
    } finally {
      setSaving(false);
    }
  }

  // Função para submeter a nova senha
  async function handleSenhaSubmit(e) {
    e.preventDefault(); // Impede o recarregamento da página (boa prática)
    if (!senhaAtual || !novaSenha) return;

    setPwdSaving(true);
    try {
      await api.changePassword({ atual: senhaAtual, nova: novaSenha });
      setShowPwd(false); 
      setSenhaAtual(""); 
      setNovaSenha("");
      // Adicionar feedback de sucesso (ex: toast "Senha alterada!")
    } catch (error) {
      // Adicionar feedback de erro (ex: toast "Senha atual incorreta")
      console.error(error);
    } finally {
      setPwdSaving(false);
    }
  }
  
  // Se os dados não foram carregados, mostra um loading
  if (!loaded) {
    return (
      <div className="p-4 flex justify-center items-center h-screen">
        <span className="loading loading-lg loading-spinner text-blue-500"></span>
      </div>
    );
  }

  return (
    <div className="p-4">
      {/* Modal de Alterar Senha */}
      <dialog ref={modalSenhaRef} className="modal" onClose={() => setShowPwd(false)}>
        <div className="modal-box bg-slate-800">
          <h3 className="font-bold text-lg">Alterar Senha</h3>
          
          <form onSubmit={handleSenhaSubmit} className="space-y-4 py-4">
            {/* Campo Senha Atual */}
            <div className="form-control">
              <label className="label">
                <span className="label-text text-white">Senha Atual</span>
              </label>
              <input
                type="password"
                placeholder="Sua senha atual"
                value={senhaAtual}
                onChange={(e) => setSenhaAtual(e.target.value)}
                className="input input-bordered w-full bg-slate-900"
                required
              />
            </div>
            
            {/* Campo Nova Senha */}
            <div className="form-control">
              <label className="label">
                <span className="label-text text-white">Nova Senha</span>
              </label>
              <input
                type="password"
                placeholder="Sua nova senha"
                value={novaSenha}
                onChange={(e) => setNovaSenha(e.target.value)}
                className="input input-bordered w-full bg-slate-900"
                required
              />
            </div>
            
            {/* Ações do Modal */}
            <div className="modal-action mt-6">
              <button
                type="button" // Evita submeter o form
                className="btn btn-ghost"
                onClick={() => setShowPwd(false)}
                disabled={pwdSaving}
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={pwdSaving}
              >
                {pwdSaving ? (
                  <span className="loading loading-spinner loading-xs"></span>
                ) : null}
                {pwdSaving ? "Salvando..." : "Salvar Senha"}
              </button>
            </div>
          </form>
        </div>
        <form method="dialog" className="modal-backdrop">
          <button onClick={() => setShowPwd(false)}>close</button>
        </form>
      </dialog>
      {/* Fim do Modal */}


      {/* Saudação (.card) */}
      <div className="card bg-slate-700 rounded-xl p-4 mb-6 border border-slate-600 shadow-lg">
        <div className="card-body p-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <div className="text-lg">Olá, <b>{form.nome || "—"}</b></div>
            <div className="text-sm opacity-80">{form.email || "—"}</div>
          </div>
          <div className="text-right">
            {/* O botão de Sair */}
            <button
              type="button"
              onClick={api.logout}
              // .btn-error para dar destaque à ação de "Sair"
              className="btn btn-error btn-outline btn-sm"
              title="Sair"
            >
              Sair
            </button>
          </div>
        </div>
      </div>

      {/* Formulário principal (.card) */}
      <div className="card bg-slate-700 rounded-xl p-4 border border-slate-600 shadow-lg">
        <div className="card-body p-2">
          {/* Usamos .form-control para agrupar label + input */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Campo Nome */}
            <div className="form-control">
              <label className="label">
                <span className="label-text text-white">Nome</span>
              </label>
              <input
                type="text"
                className="input input-bordered w-full bg-slate-800 border-slate-600"
                value={form.nome}
                onChange={(e) => onChange("nome", e.target.value)}
                placeholder="Seu nome"
              />
            </div>

            {/* Campo E-mail (read-only) */}
            <div className="form-control">
              <label className="label">
                <span className="label-text text-white">E-mail</span>
              </label>
              <input
                type="email"
                className="input input-bordered w-full bg-slate-900 border-slate-700 opacity-70"
                value={form.email}
                readOnly
                title="E-mail não editável"
              />
            </div>
            
            {/* Campo Telefone */}
            <div className="form-control">
              <label className="label">
                <span className="label-text text-white">Telefone</span>
              </label>
              <input
                type="tel"
                className="input input-bordered w-full bg-slate-800 border-slate-600"
                value={form.telefone}
                onChange={(e) => onChange("telefone", e.target.value)}
                placeholder="(00) 00000-0000"
              />
            </div>

            {/* Campo Empresa */}
            <div className="form-control">
              <label className="label">
                <span className="label-text text-white">Empresa</span>
              </label>
              <input
                type="text"
                className="input input-bordered w-full bg-slate-800 border-slate-600"
                value={form.empresa}
                onChange={(e) => onChange("empresa", e.target.value)}
                placeholder="Nome da empresa"
              />
            </div>
            
            {/* Campo Documento */}
            <div className="form-control">
              <label className="label">
                <span className="label-text text-white">Documento (CPF/CNPJ)</span>
              </label>
              <input
                type="text"
                className="input input-bordered w-full bg-slate-800 border-slate-600"
                value={form.documento}
                onChange={(e) => onChange("documento", e.target.value)}
                placeholder="CPF ou CNPJ"
              />
            </div>

            {/* Botão Alterar Senha */}
            <div className="form-control justify-end">
              <button
                type="button"
                onClick={() => setShowPwd(true)}
                // .btn-outline mantém o visual secundário
                className="btn btn-outline border-slate-600 hover:bg-slate-800"
              >
                Alterar senha
              </button>
            </div>
          </div>

          {/* Botão Salvar (Ação principal) */}
          <div className="card-actions mt-6 flex justify-end">
            <button
              onClick={onSalvar}
              disabled={saving}
              className="btn btn-primary" 
            >
              {saving ? (
                <span className="loading loading-spinner loading-xs"></span>
              ) : null}
              {saving ? "Salvando..." : "Salvar alterações"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}