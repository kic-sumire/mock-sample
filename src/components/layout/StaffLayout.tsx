import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Icon } from '@/components/ui/Icon';
import { EVENT_NAME } from '@/constants/event';
import { auth } from '@/data/store';
import styles from './StaffLayout.module.scss';

const NAV_ITEMS = [{ to: '/staff/users', label: '申し込み一覧', icon: 'list_alt' }];

/** スタッフ管理画面の共通レイアウト（サイドバー + コンテンツ） */
export function StaffLayout() {
  const navigate = useNavigate();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleLogout = async () => {
    await auth.logout();
    navigate('/staff/login', { replace: true });
  };

  const closeDrawer = () => setDrawerOpen(false);

  return (
    <div className={styles.layout}>
      {/* サイドバー */}
      <aside
        className={`${styles.sidebar}${drawerOpen ? ` ${styles.sidebarOpen}` : ''}`}
      >
        <div className={styles.sidebarHead}>
          <h2 className={styles.logo}>{EVENT_NAME}管理</h2>
        </div>
        <nav className={styles.nav}>
          <ul>
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  onClick={closeDrawer}
                  className={({ isActive }) =>
                    `${styles.navLink}${isActive ? ` ${styles.navLinkActive}` : ''}`
                  }
                >
                  <Icon name={item.icon} filled />
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className={styles.sidebarFoot}>
          <button className={styles.logout} onClick={handleLogout}>
            <Icon name="logout" />
            ログアウト
          </button>
        </div>
      </aside>

      {/* モバイル用ドロワーの背景 */}
      {drawerOpen && (
        <div className={styles.backdrop} onClick={closeDrawer} role="presentation" />
      )}

      {/* メインエリア */}
      <div className={styles.main}>
        <header className={styles.topbar}>
          <button
            className={styles.menuButton}
            onClick={() => setDrawerOpen(true)}
            aria-label="メニューを開く"
          >
            <Icon name="menu" />
          </button>
          <span className={styles.topbarTitle}>EventReg Pro</span>
        </header>

        <div className={styles.content}>
          <Outlet />
        </div>
      </div>
    </div>
  );
}
