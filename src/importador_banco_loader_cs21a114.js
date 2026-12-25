// F98.4-Z6-CS21A114 · Carga anticipada de la sustitución segura del importador BCR.
(function(){
  'use strict';
  const src='src/importador_banco_integridad_cs21a114.jsx?v=F98.4Z6CS21A114';
  if(window.CS21A114_IMPORTADOR_LOADER)return;
  window.CS21A114_IMPORTADOR_LOADER=true;
  window.anLazyCampus.loadOne(src)
    .catch(function(error){console.error('CS21A114 importador',error);});
})();
