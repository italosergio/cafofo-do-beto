import { useEffect, useState } from 'react';
import { casa, wa, suites, lazer, galeria } from './data/casa.js';

const waReserva = wa('Olá! Quero consultar a disponibilidade do Cafofo do Beto para minha temporada em Barreirinhas.');

function WhatsIcon() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3C9.4 3 4 8.3 4 14.9c0 2.4.7 4.7 2 6.7L4 29l7.6-2c1.3.7 2.8 1.1 4.4 1.1 6.6 0 12-5.3 12-11.9S22.6 3 16 3Zm5.9 16.9c-.2.7-1.4 1.4-2 1.5-.5.1-1.2.2-3.9-.8-3.3-1.3-5.4-4.6-5.6-4.8-.2-.2-1.3-1.8-1.3-3.4s.8-2.4 1.1-2.7c.3-.3.6-.4.8-.4h.6c.2 0 .5-.1.7.6l1 2.4c.1.2.2.5 0 .8l-.5.7-.5.6c-.2.2-.3.4-.1.8.2.4 1 1.7 2.2 2.7 1.5 1.4 2.8 1.8 3.2 2 .4.2.6.2.9-.1l1.1-1.3c.3-.4.6-.3 1-.2l2.3 1.1c.4.2.7.3.8.5 0 .1 0 .7-.3 1.4Z"/></svg>
  );
}

export default function App() {
  const [lightbox, setLightbox] = useState(null);
  const [form, setForm] = useState({ entrada: '', saida: '', pessoas: '' });
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (lightbox === null) return;
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowRight') setLightbox((i) => (i + 1) % galeria.length);
      if (e.key === 'ArrowLeft') setLightbox((i) => (i - 1 + galeria.length) % galeria.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  const enviarReserva = (e) => {
    e.preventDefault();
    const fmt = (d) => (d ? d.split('-').reverse().join('/') : 'a definir');
    const texto = `Olá! Quero consultar o Cafofo do Beto.\nEntrada: ${fmt(form.entrada)}\nSaída: ${fmt(form.saida)}\nPessoas: ${form.pessoas || 'a definir'}`;
    window.open(wa(texto), '_blank', 'noopener');
  };

  return (
    <>
      <header className={`topo ${scrolled ? 'rolou' : ''}`}>
        <a className="marca" href="#inicio">
          <img src="/images/logo-cafofo.webp" alt="Logo Cafofo do Beto" />
          <span>Cafofo do Beto<small>Casa por temporada · Barreirinhas</small></span>
        </a>
        <nav>
          <a href="#casa">A casa</a>
          <a href="#suites">Suítes</a>
          <a href="#lazer">Lazer</a>
          <a href="#galeria">Galeria</a>
          <a href="#localizacao">Localização</a>
        </nav>
        <a className="btn btn-laranja" href={waReserva} target="_blank" rel="noreferrer">Reservar</a>
      </header>

      <main id="inicio">
        <section className="hero">
          <div className="hero-texto">
            <p className="script">Paraíso das Dunas</p>
            <h1>Sua casa em Barreirinhas, pertinho dos Lençóis</h1>
            <p className="hero-sub">
              Casa por temporada com duas suítes climatizadas, piscina com cascata,
              terraço cheio de redes e cozinha completa — conforto e privacidade
              para a família inteira descansar entre um passeio e outro.
            </p>
            <div className="hero-acoes">
              <a className="btn btn-laranja grande" href={waReserva} target="_blank" rel="noreferrer">
                Consultar disponibilidade
              </a>
              <a className="btn btn-contorno grande" href="#galeria">Ver a casa</a>
            </div>
            <p className="hero-contato">
              Reservas no WhatsApp <strong>{casa.whatsappDisplay}</strong> · {casa.endereco}
            </p>
          </div>
          <div className="hero-mosaico">
            <img className="mosaico-grande" src="/images/hero-terraco.webp" alt="Terraço coberto do Cafofo do Beto com mesa de madeira e vista para a piscina" fetchpriority="high" />
            <img src="/images/varanda-redes.webp" alt="Varanda com redes coloridas" />
            <img src="/images/suite.webp" alt="Suíte com cama queen e cama de solteiro" />
            <img className="mosaico-logo" src="/images/logo-cafofo.webp" alt="" aria-hidden="true" />
          </div>
        </section>

        <section className="faixa" aria-label="Resumo da casa">
          <div><strong>2</strong><span>suítes com ar-condicionado</span></div>
          <div><strong>Piscina</strong><span>com cascata e espreguiçadeiras</span></div>
          <div><strong>7 redes</strong><span>no terraço coberto</span></div>
          <div><strong>Mesa p/ 8</strong><span>para confraternizar</span></div>
        </section>

        <section id="casa" className="secao casa">
          <div className="casa-foto">
            <img src="/images/terraco-mesa.webp" alt="Terraço do Cafofo do Beto com mesa de madeira" loading="lazy" />
          </div>
          <div>
            <p className="script">conforto e privacidade</p>
            <h2>Um cantinho com cara de lar, a poucos minutos das dunas</h2>
            <p>
              O Cafofo do Beto recebe famílias e grupos que querem aproveitar os
              Lençóis Maranhenses com sossego: depois do passeio, é voltar para
              casa, mergulhar na piscina, armar a rede no terraço e preparar a
              refeição na cozinha completa.
            </p>
            <p>
              A área externa também recebe confraternizações e eventos do grupo,
              com churrasqueira, freezer e mesas para todo mundo ficar junto.
            </p>
            <a className="btn btn-azul" href={casa.instagramUrl} target="_blank" rel="noreferrer">
              Ver no Instagram {casa.instagram}
            </a>
          </div>
        </section>

        <section id="suites" className="secao">
          <p className="script centro">para descansar o corpo e relaxar a mente</p>
          <h2 className="centro">Duas suítes climatizadas</h2>
          <div className="suites-grade">
            {suites.map((s) => (
              <article className="suite-card" key={s.nome}>
                <img src={s.img} alt={s.alt} loading="lazy" />
                <div>
                  <h3>{s.nome}</h3>
                  <ul>{s.itens.map((i) => <li key={i}>{i}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="lazer" className="secao lazer">
          <p className="script centro">a casa inteira é de vocês</p>
          <h2 className="centro">Área de lazer e estrutura</h2>
          <div className="lazer-grade">
            {lazer.map((item, idx) => (
              <article key={item.titulo} className={idx % 2 ? 'lazer-card azul' : 'lazer-card'}>
                <h3>{item.titulo}</h3>
                <p>{item.texto}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="galeria" className="secao">
          <p className="script centro">fotos reais da casa</p>
          <h2 className="centro">Galeria</h2>
          <div className="galeria-grade">
            {galeria.map((foto, i) => (
              <button key={foto.src} type="button" onClick={() => setLightbox(i)} aria-label={`Ampliar foto: ${foto.alt}`}>
                <img src={foto.src} alt={foto.alt} loading="lazy" />
              </button>
            ))}
          </div>
        </section>

        <section id="localizacao" className="secao localizacao">
          <div>
            <p className="script">como chegar</p>
            <h2>{casa.endereco}</h2>
            <p>
              Na cidade de Barreirinhas, porta de entrada dos Lençóis Maranhenses —
              acesso fácil de carro comum, perto de restaurantes, mercados e da
              saída dos passeios para as lagoas e o Rio Preguiças.
            </p>
            <a className="btn btn-azul" href={casa.mapsUrl} target="_blank" rel="noreferrer">Abrir no Google Maps</a>
          </div>
          <img src="/images/lagoa.webp" alt="Lagoa azul entre dunas dos Lençóis Maranhenses" loading="lazy" />
        </section>

        <section id="reserva" className="secao reserva">
          <div className="reserva-card">
            <img src="/images/logo-cafofo.webp" alt="Logo Cafofo do Beto" />
            <div>
              <h2>Consulte suas datas</h2>
              <p>Preencha e a gente continua a conversa no WhatsApp {casa.whatsappDisplay}.</p>
              <form onSubmit={enviarReserva}>
                <label>Entrada<input type="date" value={form.entrada} onChange={(e) => setForm({ ...form, entrada: e.target.value })} /></label>
                <label>Saída<input type="date" value={form.saida} onChange={(e) => setForm({ ...form, saida: e.target.value })} /></label>
                <label>Pessoas<input type="number" min="1" max="30" placeholder="Ex.: 6" value={form.pessoas} onChange={(e) => setForm({ ...form, pessoas: e.target.value })} /></label>
                <button className="btn btn-laranja grande" type="submit">Pedir orçamento no WhatsApp</button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <img src="/images/logo-cafofo.webp" alt="Logo Cafofo do Beto" />
        <p><strong>Cafofo do Beto</strong> — Casa por temporada em Barreirinhas/MA</p>
        <p>{casa.endereco} · WhatsApp {casa.whatsappDisplay} · Instagram {casa.instagram}</p>
      </footer>

      <a className="wa-flutuante" href={waReserva} target="_blank" rel="noreferrer" aria-label="Reservar pelo WhatsApp">
        <WhatsIcon />
      </a>

      {lightbox !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setLightbox(null)}>
          <button type="button" className="lb-fechar" aria-label="Fechar">×</button>
          <button type="button" className="lb-seta esquerda" aria-label="Foto anterior" onClick={(e) => { e.stopPropagation(); setLightbox((lightbox - 1 + galeria.length) % galeria.length); }}>‹</button>
          <img src={galeria[lightbox].src} alt={galeria[lightbox].alt} onClick={(e) => e.stopPropagation()} />
          <button type="button" className="lb-seta direita" aria-label="Próxima foto" onClick={(e) => { e.stopPropagation(); setLightbox((lightbox + 1) % galeria.length); }}>›</button>
        </div>
      )}
    </>
  );
}
