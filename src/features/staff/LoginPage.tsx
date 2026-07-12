import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TextField } from '@/components/ui/TextField';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { auth, ApiError } from '@/data/store';
import styles from './LoginPage.module.scss';

/** スタッフログイン画面 */
export function LoginPage() {
  const navigate = useNavigate();
  const [loginId, setLoginId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await auth.login(loginId, password);
      navigate('/staff/users', { replace: true });
    } catch (err) {
      // doc: セキュリティ上、詳細なエラーは返さない
      const message =
        err instanceof ApiError
          ? 'ログインIDまたはパスワードが正しくありません。'
          : 'ログインに失敗しました。';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      <main className={styles.card}>
        <div className={styles.head}>
          <p className={styles.headTitle}>スタッフ管理システム ログイン</p>
        </div>

        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          {error && (
            <div className={styles.alert} role="alert">
              <Icon name="error" />
              {error}
            </div>
          )}

          <TextField
            label="スタッフID"
            icon="badge"
            placeholder="IDを入力してください"
            value={loginId}
            onChange={(e) => setLoginId(e.target.value)}
            autoComplete="username"
            required
          />

          <TextField
            label="パスワード"
            icon="lock"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            required
          />

          <Button
            type="submit"
            fullWidth
            iconRight="arrow_forward"
            disabled={loading}
          >
            {loading ? 'ログイン中…' : 'ログイン'}
          </Button>
        </form>

        <div className={styles.foot}>
          <Icon name="info" className={styles.footIcon} />
          このシステムは管理者専用です。許可なくアクセスすることを禁じます。
        </div>
      </main>
    </div>
  );
}
