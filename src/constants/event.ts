// =============================================================
// イベント情報（今回のイベント専用のため定数として保持）
// =============================================================

export const EVENT_NAME = 'いもほり体験';

export interface EventInfoItem {
  icon: string; // Material Symbols アイコン名
  label: string;
  value: string;
  note?: string;
}

/** 申し込み画面に掲載するイベントの基本情報 */
export const EVENT_INFO: EventInfoItem[] = [
  {
    icon: 'event',
    label: '開催日時',
    value: '2026年10月18日（日）10:00〜13:00',
    note: '雨天の場合は10月25日（日）に順延',
  },
  {
    icon: 'location_on',
    label: '開催場所',
    value: 'みどり市民農園（みどり市さつき町1-2-3）',
    note: '駐車場あり／最寄り駅から徒歩10分',
  },
  {
    icon: 'group',
    label: '対象',
    value: '小学生〜高校生とそのご家族',
  },
  {
    icon: 'payments',
    label: '参加費',
    value: '無料',
  },
  {
    icon: 'checkroom',
    label: '持ち物',
    value: '軍手・長靴・着替え・タオル・飲み物',
  },
];
