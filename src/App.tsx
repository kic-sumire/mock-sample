import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { RegistrationPage } from '@/features/registration/RegistrationPage';
import { LoginPage } from '@/features/staff/LoginPage';
import { UserListPage } from '@/features/staff/UserListPage';
import { UserDetailPage } from '@/features/staff/UserDetailPage';
import { UserEditPage } from '@/features/staff/UserEditPage';
import { StaffLayout } from '@/components/layout/StaffLayout';
import { RequireAuth } from '@/components/layout/RequireAuth';
import { ToastProvider } from '@/components/ui/Toast';

/**
 * ルーティング定義。
 * 静的ホスティングでもディープリンクが壊れないよう HashRouter を使用する。
 */
export function App() {
  return (
    <ToastProvider>
      <HashRouter>
        <Routes>
          {/* 一般ユーザー: 申し込み登録 */}
          <Route path="/" element={<RegistrationPage />} />

          {/* スタッフ: ログイン */}
          <Route path="/staff/login" element={<LoginPage />} />

          {/* スタッフ: 認証が必要な管理画面 */}
          <Route element={<RequireAuth />}>
            <Route element={<StaffLayout />}>
              <Route path="/staff/users" element={<UserListPage />} />
              <Route path="/staff/users/:id" element={<UserDetailPage />} />
              <Route path="/staff/users/:id/edit" element={<UserEditPage />} />
            </Route>
          </Route>

          {/* それ以外は申し込み画面へ */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </HashRouter>
    </ToastProvider>
  );
}
