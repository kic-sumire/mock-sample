import { useState } from 'react';
import { PublicLayout } from '@/components/layout/PublicLayout';
import { EVENT_NAME } from '@/constants/event';
import { EventInfo } from './EventInfo';
import heroImage from '@/assets/hero-imohori.jpg';
import { Stepper } from './Stepper';
import { BasicInfoStep } from './BasicInfoStep';
import { ConfirmStep } from './ConfirmStep';
import { CompleteStep } from './CompleteStep';
import { usersApi, ApiError } from '@/data/store';
import { validateUserInput, toErrorMap } from '@/data/validation';
import type { User, UserInput } from '@/types';
import styles from './RegistrationPage.module.scss';

const EMPTY_FORM: UserInput = {
  lastName: '',
  firstName: '',
  birthday: '',
  email: '',
  tel: '',
  family: [],
};

/** 申し込み登録（基本情報 → 確認 → 完了）の一連フロー */
export function RegistrationPage() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [form, setForm] = useState<UserInput>(EMPTY_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [created, setCreated] = useState<User | null>(null);

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  // 基本情報 → 確認
  const handleProceed = () => {
    const found = validateUserInput(form);
    if (found.length > 0) {
      setErrors(toErrorMap(found));
      scrollTop();
      return;
    }
    setErrors({});
    setStep(2);
    scrollTop();
  };

  // 確認 → 送信
  const handleSubmit = async () => {
    setSubmitting(true);
    setSubmitError(null);
    try {
      const user = await usersApi.create(form);
      setCreated(user);
      setStep(3);
      scrollTop();
    } catch (e) {
      if (e instanceof ApiError && e.fieldErrors) {
        setErrors(toErrorMap(e.fieldErrors));
        setStep(1);
      } else {
        setSubmitError('送信に失敗しました。時間をおいて再度お試しください。');
      }
      scrollTop();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PublicLayout>
      <div className={styles.hero}>
        <img className={styles.heroImage} src={heroImage} alt="" aria-hidden="true" />
        <div className={styles.heroOverlay}>
          <h1 className={styles.heroTitle}>{EVENT_NAME}申し込み</h1>
        </div>
      </div>

      <div className={styles.container}>
        {step === 1 && <EventInfo />}

        <Stepper current={step} />

        {submitError && <div className={styles.alert}>{submitError}</div>}

        {step === 1 && (
          <BasicInfoStep
            form={form}
            errors={errors}
            onChange={(patch) => setForm((f) => ({ ...f, ...patch }))}
            onFamilyChange={(family) => setForm((f) => ({ ...f, family }))}
            onProceed={handleProceed}
          />
        )}

        {step === 2 && (
          <ConfirmStep
            form={form}
            submitting={submitting}
            onBack={() => {
              setStep(1);
              scrollTop();
            }}
            onSubmit={handleSubmit}
          />
        )}

        {step === 3 && created && <CompleteStep user={created} />}
      </div>
    </PublicLayout>
  );
}
