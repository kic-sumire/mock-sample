import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { PageHeader } from '@/components/layout/PageHeader';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { Spinner } from '@/components/ui/Spinner';
import { Modal } from '@/components/ui/Modal';
import { useToast } from '@/components/ui/Toast';
import { usersApi, ApiError } from '@/data/store';
import { RELATIONSHIP_LABEL } from '@/constants/relationship';
import type { User } from '@/types';
import styles from './UserDetailPage.module.scss';

/** 申し込み詳細 */
export function UserDetailPage() {
  const { id } = useParams();
  const userId = Number(id);
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    usersApi
      .get(userId)
      .then((u) => active && setUser(u))
      .catch((e) => {
        if (active && e instanceof ApiError && e.status === 404) setNotFound(true);
      })
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [userId]);

  const handleDelete = async () => {
    if (!user) return;
    setDeleting(true);
    try {
      await usersApi.remove(userId);
      showToast(`${user.lastName} ${user.firstName} 様の申し込みを削除しました`);
      navigate('/staff/users', { replace: true });
    } finally {
      setDeleting(false);
      setConfirmOpen(false);
    }
  };

  if (loading) return <Spinner block />;

  if (notFound || !user) {
    return (
      <div className={styles.wrapper}>
        <div className={styles.notFound}>
          <Icon name="search_off" className={styles.notFoundIcon} />
          <p>該当する申し込みが見つかりませんでした。</p>
          <Link to="/staff/users">
            <Button variant="ghost" iconLeft="arrow_back">
              一覧へ戻る
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.wrapper}>
      <Link to="/staff/users" className={styles.back}>
        <Icon name="arrow_back" />
        一覧へ戻る
      </Link>

      <PageHeader
        title={`${user.lastName} ${user.firstName} 様`}
        subtitle={`申し込みID: ${user.id}`}
        actions={
          <>
            <Link to={`/staff/users/${user.id}/edit`}>
              <Button variant="primary" iconLeft="edit">
                編集
              </Button>
            </Link>
            <Button
              variant="danger"
              iconLeft="delete"
              onClick={() => setConfirmOpen(true)}
            >
              削除
            </Button>
          </>
        }
      />

      {/* 申込者情報 */}
      <section className={styles.card}>
        <div className={styles.cardHead}>
          <Icon name="person" filled className={styles.cardIcon} />
          <h2 className={styles.cardTitle}>申込者（保護者）情報</h2>
        </div>
        <dl className={styles.defList}>
          <div className={styles.defRow}>
            <dt>氏名</dt>
            <dd>
              {user.lastName} {user.firstName}
            </dd>
          </div>
          <div className={styles.defRow}>
            <dt>生年月日</dt>
            <dd>{user.birthday}</dd>
          </div>
          <div className={styles.defRow}>
            <dt>メールアドレス</dt>
            <dd>
              <a href={`mailto:${user.email}`} className={styles.mail}>
                {user.email}
              </a>
            </dd>
          </div>
          <div className={styles.defRow}>
            <dt>電話番号</dt>
            <dd className={styles.code}>{user.tel}</dd>
          </div>
        </dl>
      </section>

      {/* 家族情報 */}
      <section className={styles.card}>
        <div className={styles.cardHead}>
          <Icon name="family_restroom" filled className={styles.cardIcon} />
          <h2 className={styles.cardTitle}>
            参加するお子様・ご家族（{user.family.length}名）
          </h2>
        </div>

        {user.family.length === 0 ? (
          <p className={styles.emptyFamily}>登録された参加者はいません。</p>
        ) : (
          <div className={styles.familyGrid}>
            {user.family.map((m, i) => (
              <div className={styles.familyCard} key={m.id}>
                <span className={styles.familyBadge}>{i + 1}</span>
                <div className={styles.familyBody}>
                  <span className={styles.familyName}>
                    {m.lastName} {m.firstName}
                  </span>
                  <span className={styles.familyRel}>
                    {RELATIONSHIP_LABEL[m.relationship]}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 削除確認モーダル */}
      <Modal
        open={confirmOpen}
        title="申し込みを削除しますか？"
        onClose={() => !deleting && setConfirmOpen(false)}
        actions={
          <>
            <Button
              variant="ghost"
              onClick={() => setConfirmOpen(false)}
              disabled={deleting}
            >
              キャンセル
            </Button>
            <Button variant="danger" onClick={handleDelete} disabled={deleting}>
              {deleting ? '削除中…' : '削除する'}
            </Button>
          </>
        }
      >
        <p>
          <strong>
            {user.lastName} {user.firstName}
          </strong>{' '}
          様の申し込み（参加家族 {user.family.length} 名を含む）を削除します。
          <br />
          この操作は取り消せません。
        </p>
      </Modal>
    </div>
  );
}
