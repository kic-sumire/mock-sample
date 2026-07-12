import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { PageHeader } from '@/components/layout/PageHeader';
import { TextField } from '@/components/ui/TextField';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { Pagination } from '@/components/ui/Pagination';
import { Spinner } from '@/components/ui/Spinner';
import { usersApi } from '@/data/store';
import type { Paginated, UserListItem } from '@/types';
import styles from './UserListPage.module.scss';

/** 申し込み一覧（検索・ページング） */
export function UserListPage() {
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();

  // URL クエリを検索条件の唯一の情報源とする
  const name = params.get('name') ?? '';
  const email = params.get('email') ?? '';
  const tel = params.get('tel') ?? '';
  const page = Number(params.get('page') ?? '1') || 1;

  // 入力欄はローカル state（検索ボタン押下で URL に反映）
  const [nameInput, setNameInput] = useState(name);
  const [emailInput, setEmailInput] = useState(email);
  const [telInput, setTelInput] = useState(tel);

  const [data, setData] = useState<Paginated<UserListItem> | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setNameInput(name);
    setEmailInput(email);
    setTelInput(tel);
  }, [name, email, tel]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    usersApi
      .list({ name, email, tel, page })
      .then((res) => {
        if (active) setData(res);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [name, email, tel, page]);

  const applySearch = (e: React.FormEvent) => {
    e.preventDefault();
    const next = new URLSearchParams();
    if (nameInput.trim()) next.set('name', nameInput.trim());
    if (emailInput.trim()) next.set('email', emailInput.trim());
    if (telInput.trim()) next.set('tel', telInput.trim());
    // 検索時はページを 1 に戻す
    setParams(next);
  };

  const clearSearch = () => {
    setNameInput('');
    setEmailInput('');
    setTelInput('');
    setParams(new URLSearchParams());
  };

  const goToPage = (p: number) => {
    const next = new URLSearchParams(params);
    next.set('page', String(p));
    setParams(next);
  };

  const rangeStart = data && data.total > 0 ? (data.page - 1) * data.perPage + 1 : 0;
  const rangeEnd = data ? Math.min(data.page * data.perPage, data.total) : 0;

  return (
    <div className={styles.wrapper}>
      <PageHeader title="申し込み一覧" />

      {/* 検索フィルター */}
      <form className={styles.filterCard} onSubmit={applySearch}>
        <h2 className={styles.filterTitle}>
          <Icon name="filter_list" className={styles.filterIcon} />
          検索フィルター
        </h2>
        <div className={styles.filterGrid}>
          <TextField
            label="氏名"
            icon="person"
            placeholder="例: 山田 太郎"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
          />
          <TextField
            label="メールアドレス"
            icon="mail"
            placeholder="例: user@example.com"
            value={emailInput}
            onChange={(e) => setEmailInput(e.target.value)}
          />
          <TextField
            label="電話番号"
            icon="phone"
            placeholder="例: 090-1234-5678"
            value={telInput}
            onChange={(e) => setTelInput(e.target.value)}
          />
        </div>
        <div className={styles.filterActions}>
          <Button type="button" variant="ghost" onClick={clearSearch}>
            クリア
          </Button>
          <Button type="submit" variant="neutral" iconLeft="search">
            検索
          </Button>
        </div>
      </form>

      {/* 一覧テーブル */}
      <div className={styles.tableCard}>
        <div className={styles.tableHead}>
          <span className={styles.tableCount}>
            {data
              ? `全 ${data.total.toLocaleString()} 件中 ${rangeStart}-${rangeEnd}件を表示`
              : ' '}
          </span>
        </div>

        {loading ? (
          <Spinner block />
        ) : data && data.items.length > 0 ? (
          <div className={styles.tableScroll}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>氏名</th>
                  <th>メールアドレス</th>
                  <th>電話番号</th>
                  <th aria-label="操作" />
                </tr>
              </thead>
              <tbody>
                {data.items.map((u) => (
                  <tr
                    key={u.id}
                    className={styles.row}
                    onClick={() => navigate(`/staff/users/${u.id}`)}
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') navigate(`/staff/users/${u.id}`);
                    }}
                  >
                    <td className={styles.cellName}>
                      {u.lastName} {u.firstName}
                    </td>
                    <td className={styles.cellSub}>{u.email}</td>
                    <td className={styles.cellCode}>{u.tel}</td>
                    <td className={styles.cellArrow}>
                      <Icon name="chevron_right" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className={styles.empty}>
            <Icon name="inbox" className={styles.emptyIcon} />
            <p>該当する申し込みが見つかりませんでした。</p>
          </div>
        )}

        {data && data.total > 0 && (
          <div className={styles.tableFoot}>
            <span className={styles.footInfo}>
              {rangeStart}件 〜 {rangeEnd}件 を表示中 (全 {data.total.toLocaleString()} 件)
            </span>
            <Pagination
              page={data.page}
              totalPages={data.totalPages}
              onChange={goToPage}
            />
          </div>
        )}
      </div>
    </div>
  );
}
