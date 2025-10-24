import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

function Layout() {
  return (
    <div className="min-h-dvh bg-slate-800 text-white pb-16 overflow-x-hidden">
      <main className='mx-auto w-full max-w-md px-4'>
        {/* Outlet é o "buraco" onde o React Router vai renderizar a página atual */}
        <Outlet />
      </main>
      <Navbar />
    </div>
  );
}

export default Layout;