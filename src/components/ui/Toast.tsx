import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import type { ReactNode } from 'react';
import { Icon } from './Icon';
import styles from './Toast.module.scss';

type ToastType = 'success' | 'error';

interface ToastState {
  id: number;
  message: string;
  type: ToastType;
}

interface ToastContextValue {
  showToast: (message: string, type?: ToastType) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

const DURATION = 3500;

/** アプリ全体でトースト通知を表示できるようにするプロバイダ */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<ToastState | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((message: string, type: ToastType = 'success') => {
    if (timer.current) clearTimeout(timer.current);
    // 画面遷移をまたいでも表示できるよう、id で最新のトーストを識別する
    setToast({ id: Date.now(), message, type });
    timer.current = setTimeout(() => setToast(null), DURATION);
  }, []);

  useEffect(() => () => void (timer.current && clearTimeout(timer.current)), []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className={styles.viewport} aria-live="polite" aria-atomic="true">
        {toast && (
          <div key={toast.id} className={`${styles.toast} ${styles[toast.type]}`} role="status">
            <Icon
              name={toast.type === 'success' ? 'check_circle' : 'error'}
              filled
              className={styles.icon}
            />
            <span className={styles.message}>{toast.message}</span>
            <button
              className={styles.close}
              onClick={() => setToast(null)}
              aria-label="閉じる"
            >
              <Icon name="close" />
            </button>
          </div>
        )}
      </div>
    </ToastContext.Provider>
  );
}

/** トースト表示用フック */
export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast は ToastProvider の内側で使用してください');
  return ctx;
}
