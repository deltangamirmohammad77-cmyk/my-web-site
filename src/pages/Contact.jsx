import { useState } from "react";
import Type from "../components/Type";
import Reveal from "../components/Reveal";
import { CONTACTS } from "../data/contacts";

function Contact({ t }) {
  const [msg, setMsg] = useState({ name: "", email: "", text: "" });
  const set = (k) => (e) => setMsg({ ...msg, [k]: e.target.value });
  const ready = msg.name.trim() && /^\S+@\S+\.\S+$/.test(msg.email) && msg.text.trim();
  const telegram = `https://t.me/AMDL2007?text=${encodeURIComponent(`${msg.name}\n${msg.email}\n\n${msg.text}`)}`;
  const send = t(["ثبت گفتگو", "Start the conversation"]);
  return (
    <section id="contact">
      <h2><Type text={t(["گفت‌وگو کنیم", "Let’s talk"])} /></h2>
      <Reveal className="glass card">
        <label>{t(["نام", "Name"])}<input value={msg.name} onChange={set("name")} /></label>
        <label>{t(["ایمیل", "Email"])}<input type="email" dir="ltr" value={msg.email} onChange={set("email")} /></label>
        <label>{t(["توضیحات", "Message"])}<textarea rows="4" value={msg.text} onChange={set("text")} /></label>
        <div className="row">
          {ready ? <a className="btn main" href={telegram} target="_blank" rel="noreferrer">{send}</a>
                 : <span className="btn off">{send}</span>}
        </div>
        <p className="hint">{t(["پیام در تلگرام آماده می‌شود و همان‌جا آن را می‌فرستید.", "Your message opens in Telegram, where you send it."])}</p>
      </Reveal>
      <div className="row">
        {CONTACTS.map(([n, , url]) => <a key={n} className="btn" href={url} target="_blank" rel="noreferrer">{n}</a>)}
      </div>
    </section>
  );
}

export default Contact;
