import Type from "../components/Type";
import Reveal from "../components/Reveal";
import { SKILLS } from "../data/skills";

function Skills({ t }) {
  return (
    <section id="skills">
      <h2><Type text={t(["مهارت‌ها", "Skills"])} /></h2>
      {SKILLS.map((g) => (
        <div key={g.title[1]}>
          <h3 className="group"><Type text={t(g.title)} /></h3>
          <div className="grid">
            {g.items.map(([n, f, e, used]) => (
              <Reveal className="glass card skill" key={n}>
                <h4 dir="ltr">{n}</h4>
                <p>{t([f, e])}</p>
                {used && <small>{t(["استفاده‌شده در", "Used in"])} <bdi dir="ltr">{used}</bdi></small>}
              </Reveal>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}

export default Skills;
