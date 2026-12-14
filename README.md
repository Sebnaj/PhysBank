# PhysBank 0.9 — PWA experimental

PhysBank es un banco académico local. Cada materia conserva sus alumnos, saldos, libro contable, nombre de banco, moneda, símbolo, color e icono. Los precios son porcentajes de la circulación de esa materia. Al abrir una jornada programada se congela su precio; al cerrar se liquidan juntas las compras. No se suman monedas de distintos bancos.

## Probar en Mac

En Terminal, dentro de esta carpeta: `python3 -m http.server 8000`. Abre `http://localhost:8000` en Safari. Usa datos ficticios primero. No uses doble clic en index.html. La base de datos depende del origen (protocolo, hostname y puerto); exporta una copia antes de cambiar de origen. Si tienes otras aplicaciones en localhost:8000, usa otro puerto y migra con respaldo.

## Publicar en GitHub Pages (no publicado aún)

1. Crea un repositorio **PhysBank**. Para el alojamiento gratuito, puede ser público. No subas datos, respaldos ni listas de alumnos. Sube únicamente estos archivos de código y recursos (los tests y README son opcionales). Conserva `.nojekyll`.
2. En Settings > Pages, selecciona Deploy from a branch, `main`, `/ (root)` y guarda. La dirección aparecerá en GitHub después del despliegue. No inventes una dirección si aún no se ha publicado.
3. Abre la dirección HTTPS en Safari del iPhone. En Compartir selecciona Añadir a pantalla de inicio, activa Abrir como app web si aparece, y confirma.
4. Abre desde el icono; comprueba con datos ficticios que puedes recargar, cerrar y reabrir, operar en modo avión tras la primera instalación, exportar un respaldo y restaurarlo.
5. Usa un origen dedicado, idealmente un hostname exclusivo (un dominio personalizado puede tener costo). Dos repositorios alojados en el mismo hostname de GitHub Pages comparten origen, aunque tengan rutas distintas. No alojes aplicaciones no confiables en el mismo origen. El código es público; los datos locales no se publican.

## Seguridad y recuperación

- Contraseña administrativa: mínimo 8 caracteres, verificador PBKDF2-SHA256 de 600 000 iteraciones y sal aleatoria; no se almacena en claro. El candado permite crear/cambiar contraseña y configurar una passkey. El registro/eliminación de passkey exige contraseña. Las operaciones normales de entrega y reserva no requieren autenticación. Correcciones, liquidación, reembolsos, cambios administrativos y restauración sí.
- Passkey experimental: registro de autenticador de plataforma ES256 con verificación de usuario requerida; las afirmaciones se validan localmente con desafío aleatorio, origen, RP ID, flags UP/UV y firma ECDSA. Puede solicitar Face ID, Touch ID o código del dispositivo; no garantiza biometría exclusiva. La contraseña es alternativa. No hay servidor de autenticación: es una barrera contra errores de interfaz, no protege frente a alguien con acceso al almacenamiento o a las herramientas de desarrollo. La base local y las instantáneas internas no están cifradas por PhysBank. No copies claves entre orígenes.
- Respaldos externos: AES-256-GCM, PBKDF2-SHA256 (600 000 iteraciones), sal aleatoria de 16 bytes, IV aleatorio de 12 bytes. Contraseña independiente de al menos 12 caracteres. Guarda en un gestor. Sin ella no hay recuperación del respaldo. Usa Archivos/iCloud Drive; si el menú de compartir no funciona, se descarga el archivo .physbank. Solo confirma el guardado cuando hayas comprobado que el archivo está fuera de la app. No se envía información a un servidor. Los CSV de saldos siguen sin cifrar.
- Conserva diez instantáneas locales en IndexedDB. Exporta también la instantánea seleccionada cifrada. La app recuerda la revisión de la última copia externa confirmada y recomienda otra cuando hay cambios o pasan siete días; avisa al liquidar una jornada. No guarda automáticamente archivos en iCloud ni puede comprobar que se hayan guardado. Solicita persistencia adicional en ajustes si el navegador la admite; no es garantía de permanencia.
- Restauración: admite .physbank cifrado y JSON antiguo previa advertencia. Valida el libro y requiere autorización; conserva una instantánea previa y el verificador administrativo local. Restaura únicamente tras verificar la contraseña de respaldo. En un dispositivo nuevo establece contraseña administrativa propia. No hay sincronización automática: usa un dispositivo principal, transfiere copias manualmente y evita editar dos dispositivos en paralelo.
- Actualización: service worker con caché versionada, espera activación o cierre de instancias anteriores; banner de actualización en 0.9 para versiones posteriores. No elimina IndexedDB. Antes de actualizar, guarda un respaldo. En la transición desde 0.8.1 puede ser necesario cerrar todas las ventanas y abrir nuevamente. Si reinstalas o borras datos de Safari podrías perder la base y las instantáneas locales: conserva copias externas.

## Migración 0.8.1 / AulaBank

Se mantiene la base IndexedDB `AulaBank` y formato de datos versión 1. Los campos visuales se inicializan con valores predeterminados. Los saldos y movimientos no cambian. Los respaldos JSON anteriores válidos se pueden importar. La primera migración de localStorage solo funciona en el mismo origen. No elimines el original antes de verificar restauración y saldos. Las identidades y monedas no se convierten entre bancos.

## Pruebas y alcance

`node test.js` comprueba el motor previo (incluye 750 movimientos). `node test-security.js` comprueba la migración visual, cifrado y descifrado, rechazo de contraseña incorrecta y modificación del archivo, así como una afirmación WebAuthn sintética y rechazo de origen/desafío/flags incorrectos. `node --check archivo.js` comprueba sintaxis. Se requiere Node 22 o similar. Las pruebas de navegación Chromium se bloquearon por políticas del entorno; no se verificó de extremo a extremo la interfaz, IndexedDB, el lector Excel, la instalación offline ni la passkey con Face ID real. La versión es experimental, no apta para ser única copia de datos reales sin validación en el dispositivo.
