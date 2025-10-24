import { Navigate, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Preferences } from '@capacitor/preferences';

export default function RequireAuth({ children }) {
  const [loading, setLoading] = useState(true);
  const [isAuth, setIsAuth] = useState(false);
  const location = useLocation();

  useEffect(() => {
    (async () => {
      const { value: token } = await Preferences.get({ key: 'token' });
      setIsAuth(!!token);
      setLoading(false);
    })();
  }, []);

  if (loading) return null; // pode pôr um Splash aqui
  if (!isAuth) return <Navigate to="/login" state={{ from: location }} replace />;
  return children;
}
