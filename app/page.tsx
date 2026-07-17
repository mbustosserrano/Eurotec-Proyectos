"use client";

import { FormEvent, useState } from "react";

const services = [
  ["Sistemas EIFS", "Aislamiento y acabado continuo para fachadas nuevas o existentes."],
  ["Sistemas DAFS", "Acabado exterior uniforme sobre fibrocemento y superficies cementicias."],
  ["Molduras y cornisas", "Elementos interiores y exteriores adaptados al diseño arquitectónico."],
  ["Drywall", "Soluciones ligeras para transformar espacios y crear detalles especiales."],
  ["Acabado tipo piedra", "Revestimientos con apariencia pétrea y matizado personalizado."],
  ["Detalles ornamentales", "Cielos rasos, arcos y techos abovedados de alto valor visual."],
  ["Reparación y mantenimiento", "Evaluación y recuperación de acabados interiores y exteriores."],
  ["Wall panel", "Paneles decorativos para renovar muros interiores."],
  ["Aislamiento térmico", "Soluciones para edificios, fachadas, cubiertas y techos."],
];

const projects = [
  ["/images/molduras-fachada.jpg", "Molduras exteriores", "Edificación residencial · Lima"],
  ["/images/drywall-arcos.jpg", "Drywall arquitectónico", "Arcos y detalles interiores"],
  ["/images/revestimiento-piedra.jpg", "Acabado tipo piedra", "Revestimiento arquitectónico"],
  ["/images/techo-abovedado.jpg", "Techo abovedado", "Detalle ornamental"],
  ["/images/cielo-raso.jpg", "Cielo raso", "Solución interior"],
];

const whatsapp = "https://wa.me/51968268752?text=Hola%20EUROTEC%20PROYECTOS%2C%20deseo%20solicitar%20una%20cotizaci%C3%B3n.";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [submitting, setSubmitting] = useState(false);
  const [formMessage, setFormMessage] = useState("");
  const [filter, setFilter] = useState("Todos");

  async function submitQuote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      setStatus("error");
      setFormMessage("Revisa los campos obligatorios antes de continuar.");
      form.reportValidity();
      return;
    }
    setSubmitting(true);
    setStatus("idle");
    setFormMessage("");
    try {
      const response = await fetch("/api/cotizacion", { method: "POST", body: new FormData(form) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "No se pudo enviar la solicitud.");
      setStatus("success");
      setFormMessage("Solicitud enviada. Nos comunicaremos contigo lo antes posible.");
      form.reset();
    } catch (error) {
      setStatus("error");
      setFormMessage(error instanceof Error ? error.message : "No se pudo enviar la solicitud.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <div className="topbar"><span>Gozzoli Norte 766 · San Borja · Lunes a sábado, 8:00 a. m. – 8:00 p. m.</span><span>968 268 752 · 981 822 871</span></div>
      <header className="siteHeader">
        <a className="brand" href="#inicio" aria-label="EUROTEC PROYECTOS, inicio">
          <span className="brandMark"><img src="/images/eurotec-logo.png" alt="EUROTEC"/><small>PROYECTOS</small></span>
          <span className="brandTag">Acabados en Arquitectura y Construcción</span>
        </a>
        <button className="menuButton" aria-expanded={menuOpen} aria-controls="main-nav" onClick={() => setMenuOpen(!menuOpen)}>Menú</button>
        <nav id="main-nav" className={menuOpen ? "nav open" : "nav"} aria-label="Navegación principal">
          <a href="#nosotros" onClick={() => setMenuOpen(false)}>Nosotros</a><a href="#servicios" onClick={() => setMenuOpen(false)}>Servicios</a><a href="#proyectos" onClick={() => setMenuOpen(false)}>Proyectos</a><a href="#contacto" onClick={() => setMenuOpen(false)}>Contacto</a><a className="navCta" href="#cotizacion" onClick={() => setMenuOpen(false)}>Solicitar cotización</a>
        </nav>
      </header>

      <main id="inicio">
        <section className="hero">
          <div className="heroCopy"><p className="eyebrow">Especialistas en acabados</p><h1>Soluciones técnicas que <em>elevan</em> cada proyecto.</h1><p className="lead">Sistemas de fachadas, aislamiento, drywall y acabados arquitectónicos ejecutados con calidad, seguridad y atención personalizada.</p><div className="actions"><a className="primary" href="#cotizacion">Solicitar cotización</a><a className="secondary" href="#proyectos">Ver proyectos</a></div></div>
          <div className="heroVisual" aria-label="Representación arquitectónica de una edificación"><div className="building"/><span className="visualCode">EUROTEC · LIMA · PE</span><div className="spec"><b>EIFS · DAFS · Drywall</b><p>Soluciones para edificaciones residenciales, centros comerciales y proyectos de diferentes escalas.</p></div></div>
        </section>
        <section className="trust" aria-label="Indicadores de confianza"><article><b>+13 años</b><span>Continuidad de experiencia previa.</span></article><article><b>Visita técnica</b><span>Evaluación de las condiciones del proyecto.</span></article><article><b>9 soluciones</b><span>Fachadas, interiores, cubiertas y acabados.</span></article><article><b>Lima y provincias</b><span>Evaluamos proyectos fuera de Lima.</span></article></section>

        <section className="section services" id="servicios"><div className="sectionHead"><div><p className="over">Nuestros servicios</p><h2>Especialización técnica para fachadas, interiores y cubiertas.</h2></div><p>Evaluamos el uso, las condiciones y el diseño para recomendar una solución adecuada.</p></div><div className="serviceGrid">{services.map(([name, text], index) => <article className="service" key={name}><span className="num">{String(index + 1).padStart(2,"0")}</span><h3>{name}</h3><p>{text}</p><a href={`#cotizacion`} aria-label={`Solicitar cotización de ${name}`}>Solicitar cotización</a></article>)}</div></section>

        <section className="section projects" id="proyectos"><div className="sectionHead"><div><p className="over">Proyectos realizados</p><h2>La calidad se reconoce en los detalles.</h2></div><p>Una selección de trabajos reales realizados en Lima.</p></div><div className="filters" role="group" aria-label="Filtrar proyectos">{["Todos","Fachadas","Interiores","Acabados"].map(item => <button className={filter === item ? "active" : ""} key={item} onClick={() => setFilter(item)}>{item}</button>)}</div><div className="projectGrid">{projects.map(([src,title,type],index) => <figure className={`project project-${index + 1}`} key={src}><img src={src} alt={`${title}. ${type}`} loading="lazy"/><figcaption><b>{title}</b>{type}</figcaption></figure>)}</div></section>

        <section className="section process" id="nosotros"><div className="processIntro"><p className="over">Cómo trabajamos</p><h2>Un proceso claro de principio a fin.</h2><p>Recibimos planos y fotografías, evaluamos las condiciones y coordinamos una visita técnica cuando se requiere.</p></div><div className="steps">{[["Consulta inicial","Cuéntanos qué servicio necesita tu proyecto."],["Revisión de información","Analizamos ubicación, planos, fotografías y medidas."],["Evaluación técnica","Coordinamos una visita cuando la obra lo requiere."],["Propuesta y coordinación","Definimos alcance, solución y condiciones comerciales."],["Ejecución y entrega","Desarrollamos el trabajo según los acuerdos establecidos."]].map(([title,text],i) => <article className="step" key={title}><span>0{i+1}</span><div><b>{title}</b><p>{text}</p></div></article>)}</div></section>

        <section className="section reasons"><div className="sectionHead"><div><p className="over">Por qué EUROTEC</p><h2>Conocimiento técnico, atención cercana y cuidado del acabado.</h2></div></div><div className="reasonGrid">{[["Experiencia","Continuidad de más de 13 años de experiencia previa."],["Calidad","Soluciones y materiales según el uso y ambiente."],["Seguridad","Ejecución considerando las condiciones de obra."],["Cumplimiento","Coordinación de alcances y plazos."],["Asesoría","Alternativas adaptadas al proyecto y presupuesto."],["Respaldo","Garantía o certificado según servicio y magnitud."]].map(([title,text]) => <article className="reason" key={title}><b>{title}</b><p>{text}</p></article>)}</div></section>

        <section className="quoteSection" id="cotizacion"><div className="quoteCopy"><p className="over">Solicitud de cotización</p><h2>Cuéntanos sobre tu proyecto.</h2><p>Puedes adjuntar planos o fotografías para ayudarnos a comprender el requerimiento.</p><div className="direct"><b>Atención directa</b><br/><a href="tel:+51968268752">Carlos Serrano · 968 268 752</a><br/><a href="tel:+51981822871">Melissa Bustos · 981 822 871</a></div></div><form className="form" onSubmit={submitQuote} noValidate><label>Nombre y apellidos<input name="nombre" required autoComplete="name"/></label><label>Empresa<input name="empresa" autoComplete="organization"/></label><label>Teléfono<input name="telefono" required type="tel" autoComplete="tel" pattern="[0-9 +()-]{7,}"/></label><label>Correo<input name="correo" required type="email" autoComplete="email"/></label><label>Servicio<select name="servicio" required defaultValue=""><option value="" disabled>Seleccionar servicio</option>{services.map(([name]) => <option key={name}>{name}</option>)}</select></label><label>Ubicación<input name="ubicacion" required/></label><label className="full">Descripción<textarea name="descripcion" required/></label><label className="full">Planos o fotografías (PDF, JPG o PNG; máximo 8 MB)<input name="archivos" type="file" accept=".pdf,.jpg,.jpeg,.png" multiple/></label><label className="check full"><input type="checkbox" required/> Acepto el tratamiento de mis datos para atender esta solicitud.</label>{status === "success" && <p className="formSuccess" role="status">{formMessage}</p>}{status === "error" && <p className="formError" role="alert">{formMessage}</p>}<button type="submit" disabled={submitting}>{submitting ? "Enviando…" : "Enviar solicitud"}</button></form></section>
      </main>

      <a className="whatsapp" href={whatsapp} target="_blank" rel="noreferrer" aria-label="Solicitar cotización por WhatsApp">WhatsApp · Cotizar</a>
      <footer id="contacto"><div className="footGrid"><div><div className="footLogo"><img src="/images/eurotec-logo.png" alt="EUROTEC"/></div><p>Acabados en Arquitectura y Construcción.</p></div><div><h3>Contacto</h3><a href="tel:+51968268752">968 268 752</a><a href="tel:+51981822871">981 822 871</a><a href="mailto:carlos.serrano@eurotec.pe">carlos.serrano@eurotec.pe</a><a href="mailto:melissa.bustos@eurotec.pe">melissa.bustos@eurotec.pe</a></div><div><h3>Visítanos</h3><p>Gozzoli Norte 766<br/>San Borja, Lima<br/>Lunes a sábado<br/>8:00 a. m. – 8:00 p. m.</p></div><div><h3>Empresa</h3><p>EUROTEC PROYECTOS S.A.C.<br/>RUC 20614574748</p><a href="https://www.instagram.com/eurotecperu/" target="_blank" rel="noreferrer">Instagram · @eurotecperu</a></div></div><div className="legal"><span>© {new Date().getFullYear()} EUROTEC PROYECTOS S.A.C.</span><a href="#privacidad">Aviso de privacidad</a></div></footer>
    </>
  );
}
