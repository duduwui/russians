import { Link } from 'react-router-dom';
import GlassSurface from './GlassSurface';

export default function GlassButton({
  to,
  href,
  type = 'button',
  variant = 'ghost',
  className = '',
  children,
  onClick,
  disabled = false,
  borderRadius = 14,
}) {
  const isPrimary = variant === 'primary';

  const surface = (
    <GlassSurface
      width="100%"
      height="100%"
      borderRadius={borderRadius}
      distortionScale={-180}
      displace={0.5}
      backgroundOpacity={isPrimary ? 0.1 : 0.03}
      saturation={1.2}
      brightness={50}
      opacity={0.93}
      blur={11}
      redOffset={0}
      greenOffset={10}
      blueOffset={20}
      className={`glass-btn-surface ${isPrimary ? 'glass-btn-surface--primary' : ''}`}
    >
      <span className="glass-btn-label">{children}</span>
    </GlassSurface>
  );

  const classes = `glass-btn ${isPrimary ? 'glass-btn--primary' : 'glass-btn--ghost'} ${className}`.trim();

  if (to) {
    return (
      <Link className={classes} to={to} onClick={onClick}>
        {surface}
      </Link>
    );
  }

  if (href) {
    return (
      <a className={classes} href={href} onClick={onClick}>
        {surface}
      </a>
    );
  }

  return (
    <button className={classes} type={type} onClick={onClick} disabled={disabled}>
      {surface}
    </button>
  );
}
