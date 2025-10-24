import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Cadastro() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  async function onSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      // 👉 POST /auth/register no seu backend
      // await api.post('/auth/register', { name: nome, email, password: senha });
      nav('/login', { replace: true });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-dvh flex items-center justify-center bg-[#001747] p-5">
      <div className="w-full max-w-[390px]">
        <h1 className="text-3xl text-white font-semibold text-center mb-6">Cadastro</h1>
        <form onSubmit={onSubmit} className="flex flex-col">
          <label className="text-white mb-1" htmlFor="nome">Nome</label>
          <input id="nome" className="mb-4 rounded bg-[#1c3f6e] text-white px-3 py-2"
                 value={nome} onChange={(e)=>setNome(e.target.value)} required />
          <label className="text-white mb-1" htmlFor="email">E-mail</label>
          <input id="email" type="email" className="mb-4 rounded bg-[#1c3f6e] text-white px-3 py-2"
                 value={email} onChange={(e)=>setEmail(e.target.value)} required />
          <label className="text-white mb-1" htmlFor="senha">Senha</label>
          <input id="senha" type="password" className="mb-6 rounded bg-[#1c3f6e] text-white px-3 py-2"
                 value={senha} onChange={(e)=>setSenha(e.target.value)} required />
          <button type="submit" disabled={loading}
                  className="rounded bg-[#3c8cd4] text-white font-semibold py-2 disabled:opacity-60">
            {loading ? 'Criando...' : 'Criar conta'}
          </button>
        </form>
        <p className="text-center mt-4">
          <Link to="/login" className="text-[#3c8cd4] hover:underline">Já tenho conta</Link>
        </p>
      </div>
    </div>
  );
}
