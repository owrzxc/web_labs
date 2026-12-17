export default function Button({ children, variant = 'outline' }) {
  return <button className={`btn btn--${variant}`}>{children}</button>;
}