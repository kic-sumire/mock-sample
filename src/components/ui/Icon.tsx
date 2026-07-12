interface IconProps {
  name: string;
  /** FILL 1 の塗りつぶし表示にするか */
  filled?: boolean;
  className?: string;
  /** アクセシビリティ: 意味を持つアイコンには指定する */
  label?: string;
  style?: React.CSSProperties;
}

/** Material Symbols を表示する薄いラッパー */
export function Icon({ name, filled, className, label, style }: IconProps) {
  return (
    <span
      className={`material-symbols-outlined${filled ? ' is-filled' : ''}${
        className ? ` ${className}` : ''
      }`}
      style={style}
      aria-hidden={label ? undefined : true}
      role={label ? 'img' : undefined}
      aria-label={label}
    >
      {name}
    </span>
  );
}
