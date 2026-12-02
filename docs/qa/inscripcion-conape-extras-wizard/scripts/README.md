# INS830-A2 — QA reproducible

Base auditada: 7802955abf875a82ce45d1e6461a0c8737ef93d1. Solo navegador aislado y backend simulado. No ejecutar contra URL real.
Requisitos: Node.js 22 o superior, Git con la base auditada disponible, Puppeteer 25.12.0 y Chrome/Chromium compatible. Los scripts se ejecutan desde cualquier directorio. El módulo Puppeteer puede instalarse fuera del repositorio y referenciarse mediante INS_PUPPETEER_MODULE; INS_CHROME permite indicar el binario. Si no se definen, se usa require('puppeteer') y su Chrome.
INS_QA_OUT permite seleccionar una carpeta de resultados externa al repositorio. Por defecto, el ejecutor crea una carpeta temporal exclusiva.

Ejecutar: node docs/qa/inscripcion-conape-extras-wizard/scripts/run_ins830a2.cjs

El ejecutor construye la copia de demo local (CONAPE activo solo ahí), una copia de pruebas ON y otra OFF; el gancho __insTest se inyecta solo en las copias QA, nunca en src/inscripcion.jsx ni en la demo humana. CSP, interceptación de requests y mock limitan la red. Fixtures de documentos son ficticios. ENV-5 debe seguir como único FAIL del anexo hasta Bloque B.
Las suites conservan sus denominadores; S14 se actualizó explícitamente porque el criterio antiguo (borrado al editar) contradice R2-01. Los scripts no certifican backend real, cámara física ni consentimiento persistente. Las capturas de 320/390/768/1280 se generan separadamente; no son controles adicionales de la matriz. Los perfiles de Chrome son temporales. No se usa producción, no se activa CONAPE en el código fuente ni se modifica Drive.
