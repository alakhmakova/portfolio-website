// Small label and big heading at the top of a section.
// id    – the id of the section, used by the links in the navigation
// label – small text above the heading, for example "About Me"
// title – the big heading text
function SectionTitle({ id, label, title }) {
  return (
    <div id={id} className="section-title">
      <p className="section-label">{label}</p>
      <h2>{title}</h2>
    </div>
  )
}

export default SectionTitle
