import { Link } from "react-router-dom";
import Type from "./Type";

function Hero({ t }) {
  return (
    <header>
      <div className="hero">
        <h1><Type text={t(["امیرمحمد دلتنگ", "Amirmohammad Deltang"])} /></h1>
        <p className="role">{t(["توسعه‌دهنده‌ی فرانت‌اند", "Front-end developer"])}</p>
        <p>{t(["ایده‌ها را با React به رابط‌هایی روان، مرتب و زنده تبدیل می‌کنم.", "I turn ideas into smooth, tidy, lively interfaces with React."])}</p>
        <div className="row">
          <Link className="btn main" to="/projects">{t(["دیدن پروژه‌ها", "See my work"])}</Link>
          <Link className="btn" to="/contact">{t(["گفت‌وگو کنیم", "Let’s talk"])}</Link>
        </div>
      </div>
    </header>
  );
}

export default Hero;
