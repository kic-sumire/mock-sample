import type { ReactNode } from 'react';
import { EVENT_NAME } from '@/constants/event';
import styles from './PublicLayout.module.scss';

/** 申し込み登録など、一般ユーザー向け画面の枠（ヘッダー + フッター） */
export function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.wrapper}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <span className={styles.brand}>{EVENT_NAME}</span>
        </div>
      </header>

      <main className={styles.main}>{children}</main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <p className={styles.copy}>© 2024 EventReg System. All rights reserved.</p>
          <nav className={styles.footerNav}>
            <a href="#">利用規約</a>
            <a href="#">プライバシーポリシー</a>
            <a href="#">お問い合わせ</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
