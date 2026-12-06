import './ShinyText.css';

export default function ShinyText({ children, className = '', as: Tag = 'p' }) {
  return <Tag className={`shiny-text ${className}`}>{children}</Tag>;
}
