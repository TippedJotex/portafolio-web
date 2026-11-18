export default function SectionHeading({ index, label }) {
  return <div className="section-heading"><span className="section-index">{index} / {label}</span><span className="heading-line" /></div>;
}