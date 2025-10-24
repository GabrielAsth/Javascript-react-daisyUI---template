import { useState } from "react";
import ModalAlterarSenha from "../../components/ModalAlterarSenha/ModalAlterarSenha";

const api = {
  // Troque depois pelas chamadas reais do backend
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
    ModalAlterarSenha
    console.log("CHANGE PASSWORD (mock):", { atual, nova });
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

  // carrega mock ao montar (substitua por useEffect + chamada real)
  if (!loaded) {
    api.fetchProfile().then((p) => {
      setForm(p);
      setLoaded(true);
    });
  }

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
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="p-4 ">
      <ModalAlterarSenha
        open={showPwd}
        onClose={() => setShowPwd(false)}
        onSubmit={api.changePassword}
      />

      {/* Saudação */}
      <div className="bg-slate-700 rounded-xl p-4 mb-6 border border-slate-600">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <div className="text-lg">Olá, <b>{form.nome || "—"}</b></div>
            <div className="text-sm opacity-80">{form.email || "—"}</div>
          </div>
          <div className="text-right">
          </div>
        </div>
      </div>

      {/* Formulário principal */}
      <div className="bg-slate-700 rounded-xl p-4 border border-slate-600">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm mb-1">Nome</label>
            <input
              className="w-full bg-slate-800 border border-slate-600 rounded-md px-3 py-2"
              value={form.nome}
              onChange={(e) => onChange("nome", e.target.value)}
              placeholder="Seu nome"
            />
          </div>

          <div>
            <label className="block text-sm mb-1">E-mail</label>
            <input
              className="w-full bg-slate-900 border border-slate-700 rounded-md px-3 py-2 opacity-70"
              value={form.email}
              readOnly
              title="E-mail não editável"
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Telefone</label>
            <input
              className="w-full bg-slate-800 border border-slate-600 rounded-md px-3 py-2"
              value={form.telefone}
              onChange={(e) => onChange("telefone", e.target.value)}
              placeholder="(00) 00000-0000"
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Empresa</label>
            <input
              className="w-full bg-slate-800 border border-slate-600 rounded-md px-3 py-2"
              value={form.empresa}
              onChange={(e) => onChange("empresa", e.target.value)}
              placeholder="Nome da empresa"
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Documento (CPF/CNPJ)</label>
            <input
              className="w-full bg-slate-800 border border-slate-600 rounded-md px-3 py-2"
              value={form.documento}
              onChange={(e) => onChange("documento", e.target.value)}
              placeholder="CPF ou CNPJ"
            />
          </div>

          <div className="flex items-end gap-2">
            <button
              type="button"
              onClick={() => setShowPwd(true)} and ModalAlterarSenha
              className="w-full bg-slate-800 hover:bg-slate-700 border border-slate-600 rounded-md px-3 py-2"
            >
              Alterar senha
            </button>
            <button
              type="button"
              onClick={api.logout}
              className="w-40 bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-md px-3 py-2"
              title="Sair"
            >
              Sair
            </button>
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            onClick={onSalvar}
            disabled={saving}
            className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-4 py-2 rounded-lg"
          >
            {saving ? "Salvando..." : "Salvar alterações"}
          </button>
        </div>
      </div>


      {/* Dica: seu CSS antigo cuidava do padding-bottom por conta da navbar fixa */}
      {/* Mantivemos essa ideia de spacing para nada colar na navbar. */}
      {/* refs: styles-global.css e styles-perfil.css */}
      {/* filecite markers devem ficar no texto explicativo, não aqui dentro do JSX */}
    </div>
  );
}
