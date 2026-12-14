import Type from "../components/Type";
import Reveal from "../components/Reveal";
import { PATH } from "../data/path";

function About({ t }) {
  return (
    <section id="about">
      <h2><Type text={t(["درباره من", "About me"])} /></h2>
      <Reveal className="glass card">
        <h3>{t(["کارشناسی مهندسی کامپیوتر", "BSc Computer Engineering"])}</h3>
        <p>{t(["دانشجوی ترم ۳ هستم و کنار دانشگاه، مسیر فرانت‌اند را قدم‌به‌قدم و پروژه‌محور جلو می‌برم.", "I’m in my 3rd semester, and alongside university I’m working through front-end development step by step, project by project."])}</p>
      </Reveal>
      <ol className="tree">
        {PATH.map((s) => (
          <li key={s.name}>
            <Reveal className="glass card">
              <h4 dir="ltr">{s.name}</h4>
              {s.cert
                ? <a className="btn" href={s.cert} target="_blank" rel="noreferrer">{t(["مشاهده گواهی", "View certificate"])}</a>
                : <span className="btn off">{t(["گواهی به‌زودی", "Certificate coming soon"])}</span>}
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default About;
