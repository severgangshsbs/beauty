import React from "react";
import { createRoot } from "react-dom/client";
import { ArrowUpRight, Check, Clock3, Instagram, MapPin, Menu, Send, Sparkles, X } from "lucide-react";
import "./styles.css";

const heroImage = "https://images.unsplash.com/photo-1583001931096-959e9a1a6223?auto=format&fit=crop&w=1500&q=85";
const gallery = [
  "https://images.unsplash.com/photo-1582095133179-bfd08e2fc6b3?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1597225244660-1cd128c64284?auto=format&fit=crop&w=1000&q=85"
];

const services = [
  { title: "Ламинирование ресниц", text: "Красивый изгиб, открытый взгляд и аккуратный натуральный эффект.", duration: "Длительность — добавить", price: "Стоимость — добавить" },
  { title: "Ламинирование бровей", text: "Укладка и оформление формы с учётом особенностей лица и желаемого результата.", duration: "Длительность — добавить", price: "Стоимость — добавить" },
  { title: "Комплекс ресницы + брови", text: "Гармоничное оформление взгляда за одну процедуру.", duration: "Длительность — добавить", price: "Стоимость — добавить" }
];

const benefits = [
  "Индивидуальный подбор эффекта",
  "Аккуратная работа",
  "Естественный результат",
  "Внимание к деталям",
  "Комфортная атмосфера",
  "Профессиональный подход"
];

function App() {
  const [open, setOpen] = React.useState(false);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <div className="site">
      <header className="header">
        <a className="brand" href="#" onClick={(e) => { e.preventDefault(); scrollTo("top"); }}>
          <span className="brand-mark">AK</span>
          <span><b>Анна Кожаева</b><small>LASH & BROW</small></span>
        </a>

        <nav className={open ? "nav nav-open" : "nav"}>
          <button onClick={() => scrollTo("about")}>О мастере</button>
          <button onClick={() => scrollTo("services")}>Услуги</button>
          <button onClick={() => scrollTo("results")}>До / После</button>
          <button onClick={() => scrollTo("contacts")}>Контакты</button>
        </nav>

        <button className="header-cta" onClick={() => scrollTo("booking")}>Записаться <ArrowUpRight size={16} /></button>
        <button className="menu-btn" aria-label="Меню" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><span></span> Краснодар · Lash & Brow</div>
            <h1>Ламинирование<br /><em>ресниц и бровей</em><br />в Краснодаре</h1>
            <p>Естественная красота, ухоженный взгляд и идеальная форма бровей без ежедневного макияжа.</p>
            <div className="hero-actions">
              <button className="btn btn-dark" onClick={() => scrollTo("booking")}>Записаться на процедуру <ArrowUpRight size={18} /></button>
              <button className="btn btn-light" onClick={() => scrollTo("services")}>Посмотреть услуги</button>
            </div>
            <div className="hero-note"><Sparkles size={17} /> Подбираю эффект индивидуально — под ваши черты и пожелания.</div>
          </div>
          <div className="hero-visual">
            <div className="hero-photo"><img src={heroImage} alt="Натуральный результат оформления ресниц и бровей" /></div>
            <div className="floating-card">
              <span>01</span>
              <div><b>Натуральный эффект</b><small>Аккуратно. Эстетично. Ваше.</small></div>
            </div>
          </div>
        </section>

        <section className="intro section">
          <div className="section-kicker">О подходе</div>
          <div className="intro-grid">
            <h2>Красота, которая<br /><em>выглядит естественно.</em></h2>
            <p>Ламинирование — это не про «сделать заметнее любой ценой». Это про аккуратный изгиб, ухоженность и форму, которая гармонично смотрится именно на вас.</p>
          </div>
        </section>

        <section id="about" className="about section">
          <div className="about-image"><img src={gallery[0]} alt="Рабочая эстетика мастера" /></div>
          <div className="about-copy">
            <div className="section-kicker">О мастере</div>
            <h2>Анна <em>Кожаева</em></h2>
            <p className="lead">Профессиональный подход без шаблонов — с вниманием к каждой детали.</p>
            <p>Перед процедурой я учитываю особенности внешности, направление роста волосков, форму лица и ваш привычный образ. Вместе определяем желаемый эффект, чтобы результат выглядел ухоженно и естественно.</p>
            <div className="signature">Anna K.</div>
          </div>
        </section>

        <section id="services" className="services section">
          <div className="section-heading">
            <div><div className="section-kicker">Услуги</div><h2>Выберите свой <em>ритуал красоты</em></h2></div>
            <p>Цены и длительность можно добавить после утверждения прайса.</p>
          </div>
          <div className="service-grid">
            {services.map((s, i) => (
              <article className="service-card" key={s.title}>
                <div className="service-number">0{i + 1}</div>
                <div className="service-icon"><Sparkles size={21} /></div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <div className="service-meta"><span><Clock3 size={15} /> {s.duration}</span><span>{s.price}</span></div>
                <button onClick={() => scrollTo("booking")}>Записаться <ArrowUpRight size={16} /></button>
              </article>
            ))}
          </div>
        </section>

        <section className="benefits section">
          <div className="benefits-head"><div className="section-kicker">Почему я</div><h2>Маленькие детали.<br /><em>Большая разница.</em></h2></div>
          <div className="benefit-list">
            {benefits.map((b, i) => <div className="benefit" key={b}><span>0{i + 1}</span><Check size={17} /><b>{b}</b></div>)}
          </div>
        </section>

        <section id="results" className="results section">
          <div className="section-heading">
            <div><div className="section-kicker">Результат</div><h2>До / <em>После</em></h2></div>
            <p>Здесь можно разместить реальные фотографии ваших работ.</p>
          </div>
          <div className="gallery">
            {gallery.map((src, i) => <div className="gallery-item" key={src}><img src={src} alt={`Пример результата ${i + 1}`} /><span>Пример результата</span></div>)}
          </div>
        </section>

        <section className="process section">
          <div className="section-kicker">Процесс</div>
          <div className="process-grid">
            <h2>Спокойно.<br /><em>Понятно.</em><br />С заботой.</h2>
            <div className="steps">
              {[
                ["01", "Консультация", "Подбираем желаемый результат и эффект."],
                ["02", "Подготовка", "Аккуратно подготавливаем ресницы или брови."],
                ["03", "Ламинирование", "Проводим процедуру бережно и последовательно."],
                ["04", "Финал", "Укладка, оценка результата и рекомендации по уходу."]
              ].map(([n, t, d]) => <div className="step" key={n}><span>{n}</span><div><h3>{t}</h3><p>{d}</p></div></div>)}
            </div>
          </div>
        </section>

        <section className="reviews section">
          <div className="section-kicker">Отзывы</div>
          <h2>Ваши впечатления — <em>самая ценная оценка.</em></h2>
          <div className="review-grid">
            {[1,2,3].map(i => <div className="review-card placeholder" key={i}><div className="stars">★★★★★</div><p>Здесь будет реальный отзыв клиента после его добавления.</p><span>Имя клиента</span></div>)}
          </div>
        </section>

        <section id="booking" className="booking section">
          <div className="booking-card">
            <div className="section-kicker">Запись</div>
            <h2>Готовы сделать взгляд<br /><em>более выразительным?</em></h2>
            <p>Запишитесь на ламинирование ресниц или бровей к Анне Кожаевой.</p>
            <button className="btn btn-dark" onClick={() => alert("Добавьте актуальную ссылку на онлайн-запись.")}>Записаться <ArrowUpRight size={18} /></button>
            <small>Ссылка на онлайн-запись будет добавлена сюда.</small>
          </div>
        </section>

        <section id="contacts" className="contacts section">
          <div className="contacts-copy">
            <div className="section-kicker">Контакты</div>
            <h2>Буду рада<br /><em>встрече.</em></h2>
            <div className="address"><MapPin size={20} /><div><b>Анна Кожаева</b><span>Краснодар, ул. имени 40-летия Победы, 135</span></div></div>
            <div className="contact-actions">
              <button disabled title="Добавьте актуальный номер">Телефон</button>
              <button disabled title="Добавьте ссылку">WhatsApp</button>
              <button disabled title="Добавьте ссылку"><Send size={16} /> Telegram</button>
            </div>
            <small className="hint">Контакты активируются после добавления актуальных данных.</small>
          </div>
          <div className="map-wrap">
            <iframe title="Карта — ул. имени 40-летия Победы, 135, Краснодар" src="https://www.google.com/maps?q=Краснодар,+ул.+имени+40-летия+Победы,+135&output=embed" loading="lazy"></iframe>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-brand"><span className="brand-mark">AK</span><div><b>Анна Кожаева</b><small>LASH & BROW</small></div></div>
        <span>Краснодар · ул. имени 40-летия Победы, 135</span>
        <div className="footer-right"><a href="#" aria-label="Instagram"><Instagram size={18} /></a><button onClick={() => scrollTo("booking")}>Записаться <ArrowUpRight size={15} /></button></div>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);