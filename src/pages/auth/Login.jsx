import { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Preferences } from '@capacitor/preferences';

export default function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState(null);
  const nav = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  async function onSubmit(e) {
    e.preventDefault();
    setErro(null);
    setLoading(true);
    try {
      // 👉 Trocar pelo seu backend: POST /auth/login
      // const { data } = await api.post('/auth/login', { email, password: senha });
      // await Preferences.set({ key: 'token', value: data.token });

      // Temporário para testar fluxo:
      await Preferences.set({ key: 'token', value: 'fake-token' });

      nav(from, { replace: true });
    } catch (err) {
      setErro('Falha no login');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-dvh flex items-center justify-center bg-[#001747] p-5">
      <div className="w-full max-w-[350px]">
        <div className="bg-blue-600 text-white p-3 rounded-lg mb-3">
          Tailwind está carregando?
        </div>
        <input className="border border-blue-600 rounded px-3 py-2 mb-3 w-full" placeholder="Input com Tailwind" />

        <h1 className="text-3xl text-white font-semibold text-center mb-6">Login</h1>
        <form onSubmit={onSubmit} className="flex flex-col">
          <label className="text-white mb-1" htmlFor="email">E-mail</label>
          <input id="email" type="email" className="mb-4 rounded bg-[#1c3f6e] text-white px-3 py-2"
            value={email} onChange={(e) => setEmail(e.target.value)} required />
          <label className="text-white mb-1" htmlFor="senha">Senha</label>
          <input id="senha" type="password" className="mb-6 rounded bg-[#1c3f6e] text-white px-3 py-2"
            value={senha} onChange={(e) => setSenha(e.target.value)} required />
          {erro && <p className="text-red-400 text-sm text-center mb-3">{erro}</p>}
          <button type="submit" disabled={loading}
            className="rounded bg-[#3c8cd4] text-white font-semibold py-2 disabled:opacity-60">
            {loading ? 'Entrando...' : 'Entrar'}
          </button>
        </form>
        <p className="text-center mt-4">
          <Link to="/cadastro" className="text-[#3c8cd4] hover:underline">Criar conta</Link>
        </p>
      </div>
    </div>
  );
}
