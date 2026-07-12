import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { auth } from '@/data/store';

/** 未認証の場合はログイン画面へリダイレクトするルートガード */
export function RequireAuth() {
  const location = useLocation();
  if (!auth.isLoggedIn()) {
    return <Navigate to="/staff/login" replace state={{ from: location.pathname }} />;
  }
  return <Outlet />;
}
