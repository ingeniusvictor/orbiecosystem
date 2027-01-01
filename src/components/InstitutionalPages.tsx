import { useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Building2, Check, Copy, Facebook, Instagram, MessageCircle, ShieldCheck, Youtube } from "lucide-react";
import { channels, contactTopics } from "../content/contact";
import { divisions } from "../content/routes";
import { games, gamePath } from "../content/games";
import { SITE_NAME } from "../content/site";

const external = {target:"_blank",rel:"noopener noreferrer"} as const;

export function ContactPage() {
  const [topic,setTopic] = useState<(typeof contactTopics)[number]["id"]>("demo");
  const [copyState,setCopyState] = useState<"idle"|"copied"|"manual">("idle");
  const draft = contactTopics.find(item=>item.id===topic) ?? contactTopics[0];
  const draftRef = useRef<HTMLTextAreaElement>(null);
  const copyMessage=async()=>{
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(draft.message);
      setCopyState("copied");
    } catch {
      draftRef.current?.focus();
      draftRef.current?.select();
      setCopyState("manual");
    }
  };
  return <article className="institutional-page">
    <section className="institution-hero">
      <img src="/assets/orbitron/core.webp" alt="" className="institution-hero-image"/>
      <div className="institution-hero-inner">
        <p className="orbi-eyebrow"><span/> ORBI Ecosystem SpA</p>
        <h1>Contacto</h1>
        <p className="institution-headline">Hablemos de tu próxima idea.</p>
        <p className="orbi-lead">Conoce nuestras soluciones, consulta por demostraciones o comparte una necesidad. Escribe directamente a nuestros canales, desde Rancagua, Chile.</p>
        <a className="orbi-action primary" href={channels.facebook.message} {...external}><MessageCircle size={19} aria-hidden="true"/>Abrir Messenger <ArrowUpRight size={18} aria-hidden="true"/></a>
        <a className="orbi-text-link" href={channels.facebook.href} {...external}>Ir a la página de Facebook <ArrowUpRight size={16} aria-hidden="true"/></a>
      </div>
    </section>
    <section id="consulta" className="institution-section contact-workflow" aria-labelledby="contact-prep-title">
      <div className="contact-guide">
        <h2 id="contact-prep-title">Prepara tu consulta</h2>
        <p>Selecciona el tema para obtener un mensaje inicial. Copia el texto y pégalo en Messenger o Instagram; puedes personalizarlo antes de enviarlo.</p>
        <div className="contact-flow-note"><ShieldCheck size={23} aria-hidden="true"/><p>No solicitamos tus datos aquí. Evita enviar contraseñas, RUT, documentos privados o información sensible.</p></div>
      </div>
      <div className="contact-composer">
        <label htmlFor="orbi-contact-topic">¿En qué podemos orientarte?</label>
        <select id="orbi-contact-topic" value={topic} onChange={e=>{setTopic(e.target.value as typeof topic);setCopyState("idle")}}>
          {contactTopics.map(item=><option key={item.id} value={item.id}>{item.label}</option>)}
        </select>
        <label htmlFor="orbi-contact-draft">Mensaje sugerido</label>
        <textarea id="orbi-contact-draft" ref={draftRef} readOnly rows={4} value={draft.message}/>
        <div className="contact-composer-actions"><button className="orbi-action secondary" type="button" onClick={copyMessage}>{copyState==="copied"?<Check size={18} aria-hidden="true"/>:<Copy size={18} aria-hidden="true"/>}{copyState==="copied"?"Mensaje copiado":"Copiar mensaje"}</button><a className="orbi-action primary" href={channels.facebook.message} {...external}>Abrir Messenger <ArrowUpRight size={17} aria-hidden="true"/></a></div>
        <noscript><p className="institution-note">Con JavaScript desactivado puedes copiar el mensaje inicial manualmente o abrir los canales directamente.</p></noscript><p className="contact-copy-feedback" role="status">{copyState==="copied"?"Listo. Pega el mensaje en el chat y envíalo cuando quieras.":copyState==="manual"?"Seleccionamos el texto. Usa Ctrl+C, Cmd+C o la opción de copiar de tu dispositivo.":"Esta página no envía ni almacena el mensaje."}</p>
      </div>
    </section>
    <section className="institution-section" aria-labelledby="contact-networks">
      <div className="institution-section-title"><h2 id="contact-networks">Canales oficiales</h2><p>Consulta, aprende y sigue las novedades del ecosistema.</p></div>
      <div className="contact-networks">
        <a className="contact-network" href={channels.facebook.href} {...external}><Facebook aria-hidden="true" size={24}/><div><h3>Facebook</h3><p>{channels.facebook.account}</p><span>Consultas, demostraciones y privacidad</span></div><ArrowUpRight aria-hidden="true" size={18}/></a>
        <a className="contact-network" href={channels.instagram.href} {...external}><Instagram aria-hidden="true" size={24}/><div><h3>Instagram</h3><p>{channels.instagram.account}</p><span>Mensajes directos y publicaciones</span></div><ArrowUpRight aria-hidden="true" size={18}/></a>
        <a className="contact-network" href={channels.youtube.href} {...external}><Youtube aria-hidden="true" size={24}/><div><h3>YouTube</h3><p>{channels.youtube.account}</p><span>Videos, demostraciones y aprendizaje</span></div><ArrowUpRight aria-hidden="true" size={18}/></a>
      </div>
      <p className="institution-note">Estas plataformas son externas y pueden solicitar iniciar sesión. El mensaje se envía en la plataforma que elijas, nunca desde este sitio.</p>
    </section>
    <section className="institution-section contact-company"><Building2 size={30} aria-hidden="true"/><div><h2>{SITE_NAME}</h2><p>Empresa chilena fundada en 2026 · Rancagua, Región de O’Higgins, Chile.</p><p>Las consultas de privacidad y contacto formal se reciben mediante mensaje privado a nuestra página empresarial de Facebook. Las demostraciones, servicios y presupuestos se coordinan según disponibilidad y alcance; no son compromisos automáticos.</p></div><a className="orbi-action secondary" href="/nosotros">Conocer ORBI <ArrowRight size={18} aria-hidden="true"/></a></section>
  </article>;
}

type LegalSection = {id:string;title:string;body:React.ReactNode};
function LegalPage({title,lead,sections}:{title:string;lead:string;sections:readonly LegalSection[]}) {
  return <article className="institutional-page legal-page">
    <header className="legal-title"><p className="orbi-eyebrow"><span/> ORBI Ecosystem SpA</p><h1>{title}</h1><p className="orbi-lead">{lead}</p><p className="institution-note">Última actualización: <time dateTime="2027-01-01">1 de enero de 2027</time> · Chile</p></header>
    <div className="legal-layout">
      <nav className="legal-index" aria-label="Índice de esta página"><h2>Contenido</h2><ul>{sections.map(s=><li key={s.id}><a href={"#"+s.id}>{s.title}</a></li>)}</ul></nav>
      <div className="legal-content">{sections.map(s=><section id={s.id} key={s.id} className="legal-section"><h2>{s.title}</h2>{s.body}</section>)}
        <aside className="legal-contact"><ShieldCheck size={24} aria-hidden="true"/><div><h2>¿Tienes una consulta?</h2><p>Escríbenos de forma privada a través del contacto institucional.</p><a className="orbi-text-link" href="/contacto">Información de contacto <ArrowRight size={16} aria-hidden="true"/></a></div></aside>
      </div>
    </div>
  </article>;
}

const privacySections:readonly LegalSection[] = [
  {id:"sitio",title:"Sitio corporativo",body:<><p>ORBI Ecosystem SpA, con sede en Rancagua, Chile, es responsable de este sitio institucional. La web presenta nuestras divisiones, proyectos, material audiovisual y enlaces. Sus páginas corporativas no requieren cuenta, no incluyen formularios de envío y no solicitan datos personales. La herramienta de contacto solo genera un texto en el navegador; no lo envía ni lo guarda.</p><p>Las páginas corporativas no incorporan publicidad, píxeles de seguimiento ni cookies de medición propias. Los proveedores de alojamiento, Cloudflare y Vercel, pueden tratar información técnica de conexión, como la dirección IP, solicitudes y eventos de seguridad, para operar el sitio. El navegador puede almacenar recursos en caché.</p><p>Consulta las políticas de <a href="https://www.cloudflare.com/privacypolicy/" {...external}>Cloudflare</a> y <a href="https://vercel.com/legal/privacy-policy" {...external}>Vercel</a> para conocer sus tratamientos como proveedores.</p></>},
  {id:"medicion",title:"Medición de actividad",body:<><p>Medimos cantidades agregadas de visitas al sitio, vistas a fichas y clics en enlaces oficiales de juego. La base de estadísticas conserva únicamente el día, el tipo de evento, el identificador público del juego cuando corresponde y la cantidad. No guarda direcciones IP, nombres, identificadores de visitantes, textos de consultas ni historial individual.</p><p>El navegador conserva marcas temporales por pestaña durante la sesión para reducir repeticiones dentro de ventanas de 30 minutos. No son identificadores personales y no se envían al servidor. Si activas Do Not Track o Global Privacy Control, no registramos esos eventos desde tu navegador. El conteo es aproximado y no representa personas únicas ni confirma que se inició una partida. Los juegos alojados por separado mantienen sus propios tratamientos.</p><p>Blocks Kids no incorpora perfiles, opiniones públicas ni recogida de datos de menores en su ficha. La medición de clics y vistas de la ficha es únicamente agregada.</p></>},
  {id:"comunidad",title:"Opiniones y reportes de juegos",body:<><p>El canal de comunidad solo admite mensajes de personas adultas. No solicitamos cuentas, nombres, correos, datos de menores ni otros identificadores. Los mensajes, fecha, juego, tipo y valoración opcional se conservan para moderación y mejora; no se guardan IP ni tokens del desafío en la base de ORBI. Las opiniones y sugerencias requieren aprobación humana; reportes de errores y mensajes de cuidadores de Blocks Kids son siempre privados.</p><p>Al abrir voluntariamente el formulario se carga Cloudflare Turnstile para evitar spam. Cloudflare puede procesar información técnica para verificar el desafío. Consulta su política de privacidad. El administrador puede eliminar los mensajes; solicita revisión o eliminación mediante el canal de contacto formal de ORBI. No incluyas datos personales en tu texto.</p></>},
  {id:"mensajes",title:"Mensajes y redes sociales",body:<><p>Si eliges escribirnos mediante Facebook o Instagram, la plataforma externa gestiona tu cuenta y el envío. ORBI recibe el contenido que decidas compartir y la información de perfil que la plataforma ponga a disposición. Su finalidad es atender consultas, solicitudes de demostración, soporte o ejercicio de derechos. No pedimos datos sensibles por estos canales ni una suscripción a publicidad.</p><p>Los enlaces a redes, juegos y repositorios abren servicios con sus propias condiciones y políticas de privacidad. La web no incorpora publicaciones embebidas ni envía en segundo plano tus consultas a esas plataformas. Puedes consultar las políticas de <a href="https://www.facebook.com/privacy/policy/" {...external}>Meta</a> y <a href="https://policies.google.com/privacy?hl=es" {...external}>Google</a>. Conservaremos la comunicación durante el tiempo necesario para atenderla y cumplir las obligaciones aplicables; los controles de conservación de la plataforma también pueden intervenir.</p></>},
  {id:"demos",title:"Demostraciones de software",body:<><p>Las fichas de proyectos y sus capturas son material informativo. ORBI DOCS IA es una demostración independiente que utiliza almacenamiento del navegador para documentos y preferencias; dispone de configuraciones experimentales de IA que pueden requerir proveedores externos. No introduzcas información real de clientes, documentos privados ni claves de acceso en una demo.</p><p>Las demás aplicaciones, betas y servicios enlazados pueden tener tratamientos diferentes. Revisa su información específica antes de cargar archivos o habilitar integraciones.</p></>},
  {id:"orbi-dash",title:"ORBI DASH",body:<><p>La versión Android documentada funciona sin conexión y almacena localmente registros de distancia, cristales, cantidad de carreras y opciones gráficas. La opción de carga de un personaje utiliza el archivo elegido en el dispositivo. Los datos locales pueden eliminarse al limpiar los datos de la aplicación o desinstalarla. Actualmente la ficha corresponde a una prueba cerrada; antes de instalar una nueva distribución, revisa la información de esa versión.</p><a className="orbi-text-link" href="/juegos/orbi-dash">Ficha de ORBI DASH <ArrowRight size={16} aria-hidden="true"/></a></>},
  {id:"orbi-energy-swarm",title:"ORBI Energy Swarm",body:<><p>El proyecto beta web usa almacenamiento local del navegador para récords, progreso y registros de partidas. Borrar los datos del sitio del juego puede eliminar el progreso guardado. Al abrirlo se accede a un alojamiento web separado, cuyo proveedor puede procesar los datos técnicos necesarios para servir la página.</p><a className="orbi-text-link" href="/juegos/orbi-energy-swarm">Ficha de Energy Swarm <ArrowRight size={16} aria-hidden="true"/></a></>},
  {id:"orbi-nexus-serpent",title:"ORBI Nexus Serpent",body:<><p>La beta web documentada utiliza almacenamiento local del navegador para récords, tutoriales y estadísticas de juego. Eliminar los datos del sitio puede reiniciar esos valores. La versión enlazada se aloja por separado y puede generar registros técnicos de acceso del proveedor de alojamiento.</p><a className="orbi-text-link" href="/juegos/orbi-nexus-serpent">Ficha de Nexus Serpent <ArrowRight size={16} aria-hidden="true"/></a></>},
  {id:"orbi-blocks-kids",title:"ORBI Blocks Kids · protección infantil",body:<><p>Blocks Kids está pensado para niñas y niños de 3 a 8 años, con acompañamiento de una persona adulta. No requiere registro, correo, nombre, fotos ni perfil de un menor. No tiene publicidad. La ficha del juego no contiene enlaces directos a redes sociales.</p><p>Las construcciones se guardan localmente en el navegador mediante IndexedDB, con una alternativa temporal en memoria si el almacenamiento no está disponible. Las preferencias de adultos también se conservan localmente. Una persona adulta puede restablecer los datos desde la zona para adultos o limpiar los datos del sitio en el navegador. El borrado puede ser irreversible. El alojamiento web puede registrar información técnica de conexión.</p><p>Para consultas o solicitudes sobre menores, la comunicación debe realizarla una madre, padre o cuidador. No compartan públicamente información que identifique a un menor.</p><a className="orbi-text-link" href="/juegos/orbi-blocks-kids">Información para cuidadores <ArrowRight size={16} aria-hidden="true"/></a></>},
  {id:"orbi-nexus-chess",title:"ORBI Nexus Chess",body:<><p>La beta web ofrece partidas locales y contra IA. El juego guarda partidas, progreso de campaña, ejercicios, perfil y preferencias en el navegador del dispositivo; no sincroniza el progreso entre equipos. Borrar los datos del sitio puede eliminar ese progreso. El enlace conduce al alojamiento separado del juego, cuyo proveedor puede procesar datos técnicos de acceso. La ficha corporativa no inicia una partida ni ofrece registro.</p><a className="orbi-text-link" href="/juegos/orbi-nexus-chess">Ficha de Nexus Chess <ArrowRight size={16} aria-hidden="true"/></a></>},
  {id:"derechos",title:"Derechos, solicitudes y cambios",body:<><p>Puedes solicitar información sobre datos personales que ORBI trate y, cuando corresponda, pedir su modificación, eliminación o bloqueo, conforme a la normativa chilena aplicable. Usa un mensaje privado a nuestra página empresarial de Facebook; indica que es una solicitud de privacidad, sin publicar documentos ni datos sensibles. Si es necesario verificar tu identidad, coordinaremos un medio adecuado y proporcional.</p><p>Revisamos esta información cuando cambian las funciones del sitio, juegos o canales. La normativa de referencia incluye la <a href="https://www.bcn.cl/leychile/navegar?idNorma=141599" {...external}>Ley 19.628</a> de protección de la vida privada y su reforma mediante la <a href="https://www.bcn.cl/leychile/navegar?idNorma=1209272" {...external}>Ley 21.719</a>, según su vigencia y disposiciones aplicables.</p><a className="orbi-action secondary" href={channels.facebook.message} {...external}>Consultar por mensaje privado <ArrowUpRight size={17} aria-hidden="true"/></a><a className="orbi-text-link" href={channels.facebook.href} {...external}>Ir a la página empresarial <ArrowUpRight size={16} aria-hidden="true"/></a></>},
];
export function PrivacyPage() {
  return <LegalPage title="Privacidad" lead="Cómo funciona el sitio, qué sucede cuando utilizas nuestras demos y juegos, y cómo contactar por tus datos personales." sections={privacySections}/>;
}
const termsSections:readonly LegalSection[] = [
  {id:"alcance",title:"Alcance del sitio",body:<><p>ORBI Ecosystem SpA presenta aquí sus áreas de trabajo, prototipos, proyectos y experiencias digitales. Puedes explorar el contenido y utilizar las demostraciones y juegos disponibles según su estado y las instrucciones correspondientes.</p><p>La información de un proyecto en concepto, desarrollo, beta o prueba cerrada describe su etapa actual. No garantiza su lanzamiento, precio, disponibilidad, contratación ni funcionalidades futuras. El sitio institucional no procesa compras, pagos ni reservas.</p></>},
  {id:"uso",title:"Uso responsable",body:<><p>Utiliza el sitio y los juegos de forma legal y respetuosa. No intentes acceder a sistemas o información restringidos, interferir con su funcionamiento, distribuir código malicioso, suplantar identidades ni vulnerar derechos de terceros.</p><p>No introduzcas datos personales, secretos, claves o información confidencial en las demostraciones. Si detectas un problema técnico, comunícalo de forma privada sin exponer información de otras personas.</p></>},
  {id:"proyectos",title:"Proyectos, demos y servicios",body:<><p>Las funciones experimentales de IA pueden cometer errores. Las simulaciones, estimaciones y ejemplos de energía o mantenimiento no sustituyen la ingeniería de detalle, una revisión en terreno ni decisiones profesionales. La persona responsable valida antes de actuar. La colección Sleep Frequencies es una propuesta creativa, no un tratamiento ni garantía de resultados.</p><p>Las consultas comerciales y solicitudes de demostración no constituyen contratos. Los servicios, condiciones, alcance y disponibilidad se acordarán por separado si corresponden.</p></>},
  {id:"juegos",title:"Videojuegos y menores",body:<><p>Los juegos tienen diferentes estados, plataformas y requisitos. Consulta cada ficha y las indicaciones de la versión que utilices. El progreso local puede perderse si se borran los datos o si una versión experimental cambia.</p><p>Blocks Kids está dirigido a niñas y niños con acompañamiento adulto; los cuidadores pueden consultar su información de privacidad y administrar los datos locales. Las consultas a redes sociales deben realizarlas personas adultas cuando se relacionen con menores.</p><ul>{games.map(g=><li key={g.slug}><a href={gamePath(g)}>{g.name}</a></li>)}</ul></>},
  {id:"propiedad",title:"Propiedad intelectual",body:<><p>El nombre, identidad visual, personajes, composiciones propias, diseños y contenidos originales de ORBI pertenecen a ORBI Ecosystem SpA o se utilizan con los derechos correspondientes. Se permite el acceso y uso personal de los contenidos conforme a las funciones de cada página. La reproducción comercial, distribución o modificación de material protegido requiere autorización, salvo los usos permitidos por ley o por una licencia expresa.</p><p>El software de código abierto, recursos y marcas de terceros conservan sus licencias y derechos respectivos. Los enlaces y referencias no implican afiliación ni respaldo comercial.</p></>},
  {id:"plataformas",title:"Plataformas externas y cambios",body:<><p>Los enlaces a redes sociales, repositorios, tiendas y juegos externos pueden estar sujetos a sus propias condiciones y requerir una cuenta. El sitio puede actualizar contenidos, enlaces y versiones; notificaremos cambios relevantes en estas páginas cuando corresponda.</p><p>Estas condiciones no limitan los derechos irrenunciables de las personas usuarias previstos por la legislación aplicable. Revisa también nuestra <a href="/privacidad">información de privacidad</a>. Para consultas, utiliza el <a href="/contacto">contacto institucional</a>.</p></>},
];
export function TermsPage() {
  return <LegalPage title="Términos de uso" lead="Condiciones para explorar el ecosistema, utilizar sus experiencias y consultar sobre proyectos." sections={termsSections}/>;
}
export function NotFoundPage(){
  return <article className="institutional-page">
    <section className="institution-hero institution-notfound">
      <img src="/assets/orbitron/core.webp" className="institution-hero-image" alt=""/>
      <div className="institution-hero-inner"><p className="orbi-eyebrow"><span/> Error 404</p><h1>Página no encontrada</h1><p className="institution-headline">Volvamos al universo ORBI.</p><p className="orbi-lead">La dirección puede haber cambiado o no existir. Regresa al inicio o explora nuestras divisiones.</p><div className="orbi-actions"><a className="orbi-action primary" href="/">Volver al inicio <ArrowRight size={17} aria-hidden="true"/></a><a className="orbi-action secondary" href="/juegos">Ver juegos <ArrowRight size={17} aria-hidden="true"/></a></div></div>
    </section>
    <section className="institution-section"><div className="institution-section-title"><h2>Encuentra tu división</h2></div><div className="notfound-divisions">{divisions.map(d=><a href={d.path} key={d.id} className={"accent-"+d.id}><span className="orbi-menu-dot" aria-hidden="true"/><div><h3>{d.title}</h3><p>{d.summary}</p></div><ArrowRight size={18} aria-hidden="true"/></a>)}</div><a className="orbi-text-link" href="/contacto">¿Necesitas ayuda? Contacto <ArrowRight size={17} aria-hidden="true"/></a></section>
  </article>;
}
