# INS830-B1 — reproducción coordinada

Requisitos: Node 22+, Puppeteer 25.12.0, Chrome y checkout del candidato backend correspondiente. Definir INS_QA_OUT como directorio externo al repo y INS_B1_BE_TEST como ruta absoluta de tests/ins830-b1/qa_b1_backend.cjs del candidato backend. INS_PUPPETEER_MODULE / INS_CHROME son opcionales si Puppeteer y navegador están instalados normalmente.

Desde este directorio scripts:
- node build_ins830b1.cjs
- node qa_ins830b1_browser.cjs
- node compare_ins830b1.cjs
- node prepare_b1_regressions.cjs
- ejecutar en INS_QA_OUT los cinco archivos B1_qa_ins830a*.cjs generados (anexo, regresión, suplemento, A2, scanner).

Los scripts históricos A2 siguen en el repositorio; R03 ahora espera condición visual real. El adaptador B1 cambia fixtures de 14 a 16 años y mensajes de edad; ENV-5 comprueba contrato y se certifica separadamente la persistencia simulada mediante puente local al escritor real. Se añade un solo campo de contrato, no se alteran los 41 campos anteriores. El gancho QA no se incluye en código publicado ni demo humana. CONAPE permanece false; ON solo en demo/QA. Sin conexión real. No sumar suites con controles repetidos. El ejecutor antiguo A2 se reproduce sobre su SHA histórico.
