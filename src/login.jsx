/* global React, ReactDOM, setSesion */
const { useState, useEffect, useRef } = React;

const SCRIPT_URL_LOGIN = window.APPS_SCRIPT_URL || 'https://script.google.com/macros/s/AKfycbx8O8dxCNhHQQLdRFd4vqOY_yIzE0KUG7ljk7vkieHf9hKWeund_WC0ZpuKU-Toj8sYHQ/exec';
try { window.APPS_SCRIPT_URL = window.APPS_SCRIPT_URL || SCRIPT_URL_LOGIN; } catch (_) {}

const ERR_MSG = {
  sistema_ocupado: 'El sistema está ocupado, intentá en un minuto.',
  credenciales_invalidas: 'Cédula o contraseña incorrectos. Si fallaste varias veces, esperá 15 minutos o usá Recuperar contraseña.',
  usuario_inactivo: 'Tu cuenta está desactivada. Contactá a la academia.',
  cuenta_no_activada: 'Tu cuenta todavía no está activada. Tocá Activar cuenta para solicitar un código a tu correo registrado y crear tu contraseña.',
};


function clearLocalLoginSession() {
  try {
    sessionStorage.removeItem('an_usuario');
    sessionStorage.removeItem('an_just_logged_in');
    sessionStorage.removeItem('an_login_recent_at');
    sessionStorage.removeItem('an_validacion_diferida');
    sessionStorage.removeItem('an_oral_context');
    localStorage.removeItem('an_role');
  } catch (_) {}
}

async function loginFetchJson(payload, timeoutMs = 70000) {
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
  try {
    const response = await fetch(SCRIPT_URL_LOGIN, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
      signal: controller ? controller.signal : undefined,
    });
    const text = await response.text();
    const limpio = String(text || '').trim();
    if (!limpio) return { ok:false, error:'respuesta_vacia' };
    if (limpio.charAt(0) === '<') return { ok:false, error:'backend_html', detalle:'La URL del backend devolvió HTML.' };
    try { return JSON.parse(limpio); }
    catch (e) { return { ok:false, error:'json_invalido', detalle:e.message }; }
  } catch (e) {
    return { ok:false, error:e && e.name === 'AbortError' ? 'timeout' : 'conexion', detalle:e && e.message ? e.message : String(e) };
  } finally {
    if (timer) clearTimeout(timer);
  }
}

const ROLE_LABEL = {
  superadmin: 'Superadmin',
  admin: 'Administrador',
  teacher: 'Docente',
  student: 'Estudiante',
  family: 'Familiar / Encargado',
  ventas: 'Asesor/a',
};

const HERO_SCENES = [
  { image: 'assets/login_hero_1.jpg', alt: 'Estudiantes aprendiendo inglés en línea' },
  { image: 'assets/login_hero_3.jpg', alt: 'Estudiante participando en una sesión virtual' },
  { image: 'assets/login_hero_4.jpg', alt: 'Grupo de estudiantes trabajando con una computadora' },
];

const HERO_INTERVAL_MS = 3900;

const EyeIcon = ({ off }) => (
  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor"
       strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {off
      ? <><path d="M17.94 17.94A10 10 0 0 1 12 20c-7 0-11-8-11-8a18 18 0 0 1 5.06-5.94M9.9 4.24A10 10 0 0 1 12 4c7 0 11 8 11 8a18 18 0 0 1-2.16 3.19M1 1l22 22M14.12 14.12a3 3 0 1 1-4.24-4.24" /></>
      : <><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z" /><circle cx="12" cy="12" r="3" /></>}
  </svg>
);

const ArrowIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
       strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M13 5l7 7-7 7" />
  </svg>
);

const WarnIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor"
       strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" /><path d="M12 8v5M12 16h.01" />
  </svg>
);

function HeroCarousel() {
  const [scene, setScene] = useState(0);
  const [cycle, setCycle] = useState(0);
  // F111 PERF: solamente la escena visible y la siguiente solicitan imagen al iniciar.
  // Conservamos las escenas ya visitadas para que el crossfade no pierda su imagen.
  const [requestedScenes, setRequestedScenes] = useState([0, 1]);
  const readyScenes = useRef(new Set());

  useEffect(() => {
    const next = (scene + 1) % HERO_SCENES.length;
    setRequestedScenes(current => current.includes(next) ? current : [...current, next]);
  }, [scene]);

  useEffect(() => {
    const reduceMotion = window.matchMedia
      && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return undefined;

    const timer = window.setInterval(() => {
      const next = (scene + 1) % HERO_SCENES.length;
      // Red lenta: no mostrar una escena hasta que su imagen esté lista.
      if (!readyScenes.current.has(next) || document.hidden) return;
      setScene(next);
      setCycle(current => current + 1);
    }, HERO_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [scene]);

  const selectScene = (index) => {
    const activate = () => {
      setRequestedScenes(current => current.includes(index) ? current : [...current, index]);
      setScene(index);
      setCycle(current => current + 1);
    };
    if (readyScenes.current.has(index)) { activate(); return; }
    // Navegación manual a una escena aún no solicitada: precargar antes de mostrar.
    const preload = new Image();
    preload.onload = () => { readyScenes.current.add(index); activate(); };
    preload.onerror = () => {}; // conservar la escena visible ante fallo de red
    preload.src = HERO_SCENES[index].image;
  };

  return (
    <section className="hero-carousel" aria-label="Presentación de Academia Norteamericana">
      <div className="hero-scenes" aria-live="off">
        {HERO_SCENES.map((item, index) => (
          <figure
            className={'hero-scene' + (scene === index ? ' is-active' : '')}
            key={item.image}
            aria-hidden={scene !== index}
          >
            {requestedScenes.includes(index) && <img
              src={item.image}
              alt={scene === index ? item.alt : ''}
              className="hero-photo"
              draggable="false"
              loading={index === 0 ? 'eager' : 'lazy'}
              decoding="async"
              fetchPriority={index === 0 ? 'high' : 'low'}
              onLoad={() => readyScenes.current.add(index)}
            />}
          </figure>
        ))}
      </div>


      <nav className="hero-progress" aria-label="Cambiar imagen promocional">
        {HERO_SCENES.map((item, index) => (
          <button
            key={item.image}
            type="button"
            className={scene === index ? 'is-active' : ''}
            onClick={() => selectScene(index)}
            aria-label={`Mostrar imagen ${index + 1} de ${HERO_SCENES.length}`}
            aria-current={scene === index ? 'true' : undefined}
          >
            <span
              key={scene === index ? `${index}-${cycle}` : `idle-${index}`}
              className="hero-progress-fill"
            />
          </button>
        ))}
      </nav>
    </section>
  );
}
function nombreSaludoLogin(account) {
  const preferred = String(account?.nombre_saludo || account?.primer_nombre || '').trim();
  if (preferred) return preferred.split(/\s+/)[0];
  const parts = String(account?.nombre || '').trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return 'de nuevo';
  // Los estudiantes provenientes de DATOS/TSE se guardan como APELLIDO1 APELLIDO2 NOMBRE(S).
  // Para otros roles se conserva el orden normal configurado en USUARIOS.
  if (String(account?.rol || '').toLowerCase() === 'student') {
    if (parts.length >= 3) return parts[2];
    if (parts.length === 2) return parts[1];
  }
  return parts[0];
}

function GroupModal({ data, onPick, onCancel }) {
  return (
    <div className="modal-scrim" onClick={onCancel}>
      <div className="modal" onClick={event => event.stopPropagation()}>
        <div className="m-kicker">Selección de grupo</div>
        <h2>Hola, {nombreSaludoLogin(data)}</h2>
        <div className="m-sub">Tenés {data.grupos.length} grupos asignados. Elegí con cuál querés trabajar en esta sesión.</div>
        {data.grupos.map((group, index) => (
          <button key={index} className="group-opt" onClick={() => onPick(group)}>
            <div>
              <div className="g-name">{group.grupo}</div>
              <div className="g-prog">Programa {group.programa || 'SIN_INA'}</div>
            </div>
            <span className="g-arrow"><ArrowIcon /></span>
          </button>
        ))}
        <button className="m-cancel" onClick={onCancel}>Cancelar</button>
      </div>
    </div>
  );
}

function RedirectOverlay({ account }) {
  return (
    <div className="redirect">
      <div>
        <div className="redirect-loader"><span /><span /><span /></div>
        <div className="r-title">¡Hola, {nombreSaludoLogin(account)}!</div>
        <div className="r-sub">{ROLE_LABEL[account.rol] || 'Usuario'} · Entrando al Campus…</div>
      </div>
    </div>
  );
}

function App() {
  const [usuario, setUsuario] = useState('');
  const [pass, setPass] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [delayed, setDelayed] = useState(false);
  useEffect(() => {
    setDelayed(false);
    if (!loading) return;
    const t = setTimeout(() => setDelayed(true), 8000);
    return () => clearTimeout(t);
  }, [loading]);
  const [err, setErr] = useState('');
  const [activationNeeded, setActivationNeeded] = useState(false);
  const [pendingMulti, setPendingMulti] = useState(null);
  const [account, setAccount] = useState(null);
  const [shaking, setShaking] = useState(false);
  const requestRef = useRef(0);

  useEffect(() => {
    if (!err) return undefined;
    setShaking(true);
    const timer = setTimeout(() => setShaking(false), 460);
    return () => clearTimeout(timer);
  }, [err]);

  const finishLogin = (acc) => {
    setAccount(acc);
    try {
      clearLocalLoginSession();
      sessionStorage.setItem('an_just_logged_in', '1');
      sessionStorage.setItem('an_login_recent_at', String(Date.now()));
      const gruposAsignados = acc.grupos || (acc.grupo ? [acc.grupo] : []);
      const grupoActivo = acc.grupoActivo || acc.grupo || gruposAsignados[0] || null;
      setSesion({
        rol: acc.rol,
        nombre: acc.nombre,
        grupo: grupoActivo,
        grupos: gruposAsignados,
        grupoActivo,
        codigo: acc.codigo || null,
        cedula: acc.cedula || null,
        programa: acc.programa || 'SIN_INA',
        token: acc.token || null,
        expira: acc.expira || null,
        nivel_activo: acc.nivel_activo || null,
        estatus_activo: acc.estatus_activo || null,
        niveles_estatus: acc.niveles_estatus || {},
        estudiante_gratis: acc.estudiante_gratis === true,
        perfil_pre_matricula: acc.perfil_pre_matricula === true,
        etapa: acc.etapa || null,
        correo: acc.correo || null,
        telefono: acc.telefono || null,
      });
      const rolCampus = acc.rol === 'teacher' ? 'teacher'
        : acc.rol === 'student' ? 'student'
        : acc.rol === 'ventas' ? 'ventas'
        : 'admin';
      localStorage.setItem('an_role', rolCampus);
    } catch (_) {}
    const destino = acc.rol === 'ventas' ? 'ventas.html' : 'campus.html';
    setTimeout(() => { window.location.href = destino; }, 180);
  };

  const submit = async (event) => {
    event.preventDefault();
    if (loading) return;
    setErr('');
    setActivationNeeded(false);
    const usuarioLimpio = String(usuario || '').trim().toLowerCase();
    if (!usuarioLimpio || !pass) {
      setErr('Completá ambos campos para continuar.');
      return;
    }
    if (!SCRIPT_URL_LOGIN) {
      setErr('Backend no configurado. Recargá la página.');
      return;
    }

    const reqId = requestRef.current + 1;
    requestRef.current = reqId;
    setLoading(true);
    clearLocalLoginSession();

    const data = await loginFetchJson({
      fn: 'iniciarSesion',
      usuario: usuarioLimpio,
      clave: pass,
    });

    if (reqId !== requestRef.current) return;

    if (!data.ok) {
      setLoading(false);
      if (data.error === 'timeout') setErr('El servidor tardó demasiado. Reintentá en unos segundos.');
      else if (data.error === 'backend_html') setErr('El Campus recibió HTML en vez de respuesta del servidor. Recargá con Ctrl+F5.');
      else if (data.error === 'json_invalido') setErr('Respuesta inválida del servidor. Recargá e intentá de nuevo.');
      else if (data.error === 'conexion') setErr('No se pudo conectar. Revisá la conexión e intentá de nuevo.');
      else {
        if (data.error === 'cuenta_no_activada') setActivationNeeded(true);
        setErr(ERR_MSG[data.error] || ERR_MSG.sistema_ocupado);
      }
      return;
    }

    if (data.multiGrupo && Array.isArray(data.grupos) && data.grupos.length > 0) {
      const first = data.grupos[0] || {};
      const gruposAsignados = data.grupos
        .map(item => typeof item === 'string' ? item : (item.grupo || item.cod_grupo || item.codigo || item.code || ''))
        .filter(Boolean);
      finishLogin({
        rol: data.rol,
        nombre: data.nombre,
        grupos: gruposAsignados,
        grupoActivo: typeof first === 'string' ? first : (first.grupo || first.cod_grupo || first.codigo || first.code || gruposAsignados[0] || null),
        grupo: typeof first === 'string' ? first : (first.grupo || first.cod_grupo || first.codigo || first.code || gruposAsignados[0] || null),
        codigo: data.codigo || first.codigo || null,
        cedula: (data.cedula || usuarioLimpio || '').toString().trim().toLowerCase() || null,
        programa: first.programa || data.programa || 'SIN_INA',
        token: data.token || null,
        expira: data.expira || null,
      });
      return;
    }

    finishLogin({
      rol: data.rol,
      nombre: data.nombre,
      grupo: data.grupo || null,
      codigo: data.codigo || null,
      cedula: (data.cedula || usuarioLimpio || '').toString().trim().toLowerCase() || null,
      programa: data.programa || 'SIN_INA',
      token: data.token || null,
      expira: data.expira || null,
      estudiante_gratis: data.estudiante_gratis === true,
      perfil_pre_matricula: data.perfil_pre_matricula === true,
      etapa: data.etapa || null,
      correo: data.correo || null,
      telefono: data.telefono || null,
    });
  };

  const pickGroup = (group) => {
    const pending = pendingMulti;
    setPendingMulti(null);
    const gruposAsignados = (Array.isArray(pending.grupos) ? pending.grupos : [])
      .map(item => typeof item === 'string' ? item : item.grupo)
      .filter(Boolean);
    finishLogin({
      rol: pending.rol,
      nombre: pending.nombre,
      grupos: gruposAsignados.length ? gruposAsignados : [group.grupo],
      grupoActivo: group.grupo,
      codigo: group.codigo || null,
      cedula: pending.cedula || (usuario || '').toString().trim().toLowerCase() || null,
      programa: group.programa || 'SIN_INA',
      token: pending.token || null,
      expira: pending.expira || null,
    });
  };

  const busy = loading || !!account;

  return (
    <>
      <main className="auth-shell">
        <HeroCarousel />
        <section className="login-panel">
          <div className={'login-card' + (shaking ? ' shake' : '')}>
            <a className="login-home" href="/" aria-label="Inicio Academia Norteamericana"><img src="assets/logo.png" alt="Academia Norteamericana" /></a>
            <h2>Bienvenido de nuevo</h2>
            <p className="login-subtitle">Ingresá con tu número de cédula</p>

            <form onSubmit={submit} noValidate>
              <div className="field">
                <label htmlFor="usuario">Cédula o usuario</label>
                <div className="ctrl">
                  <input id="usuario" type="text" autoComplete="username" placeholder="Ej: 1-2345-6789"
                         value={usuario} disabled={busy} onChange={event => { setUsuario(event.target.value); setErr(''); setActivationNeeded(false); }} autoFocus />
                </div>
              </div>

              <div className="field">
                <label htmlFor="clave">Contraseña</label>
                <div className={'ctrl' + (err ? ' has-error' : '')}>
                  <input id="clave" type={showPass ? 'text' : 'password'} autoComplete="current-password"
                         placeholder="Tu contraseña" className="with-trail" value={pass}
                         disabled={busy}
                         onChange={event => { setPass(event.target.value); setErr(''); }} />
                  <button type="button" className="toggle-eye" disabled={busy} onClick={() => setShowPass(value => !value)}
                          aria-label={showPass ? 'Ocultar contraseña' : 'Mostrar contraseña'}>
                    <EyeIcon off={showPass} />
                  </button>
                </div>
                {err && <div className="field-error"><WarnIcon /> {err}</div>}
              </div>

              <div className="btns">
                <button type="submit" className="btn btn-primary" disabled={busy}>
                  {busy
                    ? <><span className="spinner" /> {account ? 'Redirigiendo…' : 'Verificando…'}</>
                    : <>Ingresar al Campus <ArrowIcon /></>}
                </button>
                {loading && delayed && <p role="status">Estamos verificando tu acceso. Puede tardar unos segundos.</p>}
                <a className="btn btn-secondary activation-link" href="recovery.html?modo=activar" onClick={() => { try { sessionStorage.setItem('an_recovery_id', String(usuario || '').trim().toLowerCase()); } catch (_) {} }}>Activar cuenta</a>
                <button type="button" className="btn btn-secondary" onClick={() => { window.location.href = 'inscripcion.html'; }}>
                  ¡Matricúlate aquí!
                </button>
              </div>
            </form>
            <div className="forgot"><a href="recovery.html">¿Olvidaste tu contraseña?</a></div>
          </div>
        </section>
      </main>

      {pendingMulti && <GroupModal data={pendingMulti} onPick={pickGroup} onCancel={() => setPendingMulti(null)} />}
      {account && <RedirectOverlay account={account} />}
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
