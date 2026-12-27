// F98.4-Z6-CS21A127 · Reutiliza el visor visual del docente para estudiantes.
/* global React */
(function(){
  'use strict';
  const VERSION='F98.4-Z6-CS21A127';
  const NAMES={B1:'Básico I',B2:'Básico II',I1:'Intermedio I',I2:'Intermedio II'};
  const bookProxyT = label => window.AN_I18N?.t(label) || label;

  function VisualProxy({level}){
    const Component=window.__AN_BOOK_RESOURCES_COMPONENT__;
    if(typeof Component!=='function')return <div className="ca125-state error"><strong>{bookProxyT('El visor visual del libro no está disponible.')}</strong></div>;
    const original=sessionStorage.getItem('an_usuario');
    let parsed={};
    try{parsed=JSON.parse(original||'null')||{};}catch(_){parsed={};}
    try{
      sessionStorage.setItem('an_usuario',JSON.stringify({...parsed,nivel_activo:level,NIVEL_ACTIVO:level}));
      return Component({studentMode:true,initialType:'SB'});
    }finally{
      if(original==null)sessionStorage.removeItem('an_usuario');
      else sessionStorage.setItem('an_usuario',original);
    }
  }

  function StudentBooksProxyCS21A126({level}){
    const safe=NAMES[level]?level:'B1';
    return <div className="sb126-wrap" data-student-book-types="SB,WB">
      <div className="sb126-downloads">
        <div><strong>{safe} · {bookProxyT(NAMES[safe])}</strong><span>{bookProxyT('Los libros se muestran como páginas e imágenes, igual que en la vista docente.')}</span></div>
      </div>
      <div className="sb126-visual"><VisualProxy key={safe} level={safe}/></div>
    </div>;
  }

  if(!document.getElementById('an-student-books-proxy-cs21a126-css')){
    const style=document.createElement('style');
    style.id='an-student-books-proxy-cs21a126-css';
    style.textContent='.sb126-wrap{display:grid;grid-template-columns:minmax(0,1fr);gap:12px}.sb126-downloads{padding:15px;border:1px solid var(--line,#e5e0d8);border-radius:16px;background:#fff}.sb126-downloads>div:first-child strong,.sb126-downloads>div:first-child span{display:block}.sb126-downloads>div:first-child strong{color:#001e47;font-size:16px}.sb126-downloads>div:first-child span{margin-top:3px;color:#6f6a63;font-size:11px}';
    document.head.appendChild(style);
  }
  window.StudentBooksProxyCS21A126=StudentBooksProxyCS21A126;
  window.__AN_STUDENT_BOOKS_PROXY_VERSION__=VERSION;
})();
