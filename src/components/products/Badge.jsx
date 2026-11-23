function Badge({ text, color }) {
  return <span className={`badge badge-${color}`}>{text}</span>;
}

export default Badge;