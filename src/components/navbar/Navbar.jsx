import { NavLink } from 'react-router-dom';

export default function Navbar() {
  
  return (
    <nav className="btm-nav">
      {/* Item 1: Início */}
      <NavLink
        to="/" 
        /* Se 'isActive' for verdadeiro, aplicamos a classe 'active' do daisyUI */
        className={({ isActive }) => (isActive ? 'active' : '')}
        end 
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
        <span className="btm-nav-label">Início</span>
      </NavLink>

      {/* Item 2: Histórico */}
      <NavLink
        to="/historico"
        className={({ isActive }) => (isActive ? 'active' : '')}
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
        </svg>
        <span className="btm-nav-label">Histórico</span>
      </NavLink>

      {/* Item 3: Perfil */}
      <NavLink
        to="/Perfil" 
        className={({ isActive }) => (isActive ? 'active' : '')} 
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
        </svg>
        <span className="btm-nav-label">Perfil</span>
      </NavLink>
    </nav>
  );
}