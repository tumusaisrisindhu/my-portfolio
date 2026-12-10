export default function ResultCard({ title, value }) {
  return <div className="tool-result"><p>{title}</p><output>₹ {value}</output></div>;
}
