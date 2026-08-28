export default function Card({ children, className = "", ...props }) {
  return (
    <div
      className={`bg-surface border border-border rounded-2xl shadow-soft ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
