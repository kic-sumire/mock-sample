import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { PageHeader } from '@/components/layout/PageHeader';
import { ApplicantFields } from '@/components/forms/ApplicantFields';
import { FamilyEditor } from '@/components/forms/FamilyEditor';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { Spinner } from '@/components/ui/Spinner';
import { useToast } from '@/components/ui/Toast';
import { usersApi, ApiError } from '@/data/store';
import { validateUserInput, toErrorMap } from '@/data/validation';
import type { FamilyMemberInput, User, UserInput } from '@/types';
import styles from './UserEditPage.module.scss';

function toInput(user: User): UserInput {
  return {
    lastName: user.lastName,
    firstName: user.firstName,
    birthday: user.birthday,
    email: user.email,
    tel: user.tel,
    family: user.family.map<FamilyMemberInput>((m) => ({
      lastName: m.lastName,
      firstName: m.firstName,
      relationship: m.relationship,
    })),
  };
}

/** 申し込み更新（編集） */
export function UserEditPage() {
  const { id } = useParams();
  const userId = Number(id);
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [form, setForm] = useState<UserInput | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    usersApi
      .get(userId)
      .then((u) => active && setForm(toInput(u)))
      .catch((e) => {
        if (active && e instanceof ApiError && e.status === 404) setNotFound(true);
      })
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [userId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form) return;
    const found = validateUserInput(form);
    if (found.length > 0) {
      setErrors(toErrorMap(found));
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setErrors({});
    setSaving(true);
    setSaveError(null);
    try {
      await usersApi.update(userId, form);
      showToast('申し込み内容を保存しました');
      navigate(`/staff/users/${userId}`, { replace: true });
    } catch (err) {
      if (err instanceof ApiError && err.fieldErrors) {
        setErrors(toErrorMap(err.fieldErrors));
      } else {
        setSaveError('更新に失敗しました。時間をおいて再度お試しください。');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Spinner block />;

  if (notFound || !form) {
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
      <Link to={`/staff/users/${userId}`} className={styles.back}>
        <Icon name="arrow_back" />
        詳細へ戻る
      </Link>

      <PageHeader title="申し込みの編集" subtitle={`申し込みID: ${userId}`} />

      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        {saveError && <div className={styles.alert}>{saveError}</div>}

        <section className={styles.card}>
          <div className={styles.cardHead}>
            <Icon name="person" filled className={styles.cardIcon} />
            <h2 className={styles.cardTitle}>申込者（保護者）情報</h2>
          </div>
          <ApplicantFields
            value={form}
            onChange={(patch) => setForm((f) => (f ? { ...f, ...patch } : f))}
            errors={errors}
          />
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHead}>
            <Icon name="family_restroom" filled className={styles.cardIcon} />
            <h2 className={styles.cardTitle}>参加するお子様・ご家族</h2>
          </div>
          <FamilyEditor
            members={form.family}
            onChange={(family) => setForm((f) => (f ? { ...f, family } : f))}
            errors={errors}
          />
        </section>

        <div className={styles.actions}>
          <Link to={`/staff/users/${userId}`}>
            <Button type="button" variant="ghost" iconLeft="close" disabled={saving}>
              キャンセル
            </Button>
          </Link>
          <Button type="submit" variant="primary" iconLeft="save" disabled={saving}>
            {saving ? '保存中…' : '保存する'}
          </Button>
        </div>
      </form>
    </div>
  );
}
