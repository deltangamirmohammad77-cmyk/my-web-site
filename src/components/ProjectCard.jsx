import Reveal from "./Reveal";

function ProjectCard({ p, t }) {
  return (
    <Reveal className="glass card project">
      <div className="window" dir="ltr">
        <img src={p.image} alt={p.title} />
      </div>
      <h3>{p.title}<small>{t(p.kind)}</small></h3>
      <p>{t(p.text)}</p>
      <ul>{t(p.points).map((x) => <li key={x}>{x}</li>)}</ul>
      <div className="tags" dir="ltr">{p.tags.map((x) => <span key={x}>{x}</span>)}</div>
      <div className="row">
        {[[p.demo, ["لایو دمو", "Live demo"]], [p.code, ["کد پروژه", "Source code"]]].map(([url, label]) =>
          url ? <a key={label[1]} className="btn" href={url} target="_blank" rel="noreferrer">{t(label)}</a>
              : <span key={label[1]} className="btn off">{t(label)} ({t(["به‌زودی", "soon"])})</span>)}
      </div>
    </Reveal>
  );
}

export default ProjectCard;
