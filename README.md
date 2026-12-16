# Pase · Gestión de eventos y control de asistencia

Adaptación educativa de código abierto con interfaz web, API de Node.js y base de datos PostgreSQL de Supabase. Se conserva la licencia [MIT](LICENSE) del [proyecto original KrisOsoM/qr-local](https://github.com/KrisOsoM/qr-local/tree/ddec435ae6b9df6e442a7579186bb651984e9406). Los componentes integrados se detallan en [los avisos de terceros](THIRD_PARTY_NOTICES.md).


## Aplicación

La versión de partida para el examen está en la rama examen. La aplicación incluye un formulario web, una API de Node.js 24 y el script de base de datos de la carpeta supabase/migrations. Usa un proyecto de Supabase propio y vacío. Las tablas están en el esquema pase.

La configuración del servidor requiere SUPABASE_URL y SUPABASE_PUBLISHABLE_KEY, que pueden definirse en .env.local para la ejecución local. Usa la clave publicable y conserva las claves fuera de Git. Los scripts de npm test, build y start permiten probar, compilar y servir la aplicación. El puerto predeterminado es el 3000.

## Ejecución local

Necesitas Node.js 24 y un proyecto Supabase vacío. Ejecuta la migración `supabase/migrations/20261216161000_esquema_qr.sql` en el SQL Editor de Supabase. Crea `.env.local` con tu URL y clave publicable:

```env
SUPABASE_URL=https://TU-PROYECTO.supabase.co
SUPABASE_PUBLISHABLE_KEY=sb_publishable_TU_CLAVE
```

Luego ejecuta:

```sh
npm ci
npm test
npm run build
npm start
```

Abre `http://localhost:3000`. La primera visita crea datos de demostración en el espacio del navegador. Crea un evento, emite una entrada y valida su código dos veces: el primer intento registra el ingreso y el segundo se rechaza. La tabla `tickets.eventId` referencia `events.id` para relacionar cada entrada con su evento.

## Contenedor Docker

```sh
docker build -t pase .
docker run --name pase --env-file .env.local -p 3000:3000 pase
```

La base de datos vive en Supabase, por lo que los datos persisten al reiniciar el contenedor. Para comprobarlo, detén e inicia el mismo contenedor con `docker stop pase` y `docker start pase`, y recarga la aplicación en el mismo navegador. La cookie de sesión identifica el mismo espacio.

## Integración y despliegue

La versión publicada está disponible en https://is505-qr-examen.vercel.app. Cada push a `main` activa la verificación y, si pasa, el despliegue de producción.

`.github/workflows/pipeline.yml` ejecuta las pruebas, la compilación y la construcción de la imagen en cada push y pull request a `examen` o `main`. Una prueba fallida deja el job `verify` en rojo y bloquea el job de despliegue.

Para activar la publicación desde GitHub Actions, configura `SUPABASE_URL` y `SUPABASE_PUBLISHABLE_KEY` como variables de entorno de producción del proyecto en Vercel, y añade en GitHub Actions los secretos `VERCEL_TOKEN`, `VERCEL_ORG_ID` y `VERCEL_PROJECT_ID`. Después crea la variable de repositorio `VERCEL_DEPLOY_ENABLED=true`. El job de producción se ejecuta únicamente después de pasar `verify` y al hacer push a `main`. Configura `main` como rama de producción del proyecto Vercel y deja la publicación de producción a cargo de este workflow.

La URL pública, el commit, las capturas y el video deben añadirse al informe del examen después de completar la configuración con las cuentas del estudiante. Usa alias ficticios y no incluyas claves en capturas ni en el repositorio.

## Datos

GET y PUT en /api/workspace consultan y guardan datos a través de la API de Supabase. El servidor valida las reglas de cada aplicación y envía una clave de espacio derivada de una cookie aleatoria. PostgreSQL aplica el control de acceso por filas, verifica las relaciones entre tablas y usa una revisión para evitar sobrescrituras. Cada navegador conserva su propio espacio. Prueba el guardado y la lectura desde el mismo navegador y dirección.

Usa únicamente datos ficticios. La separación de las sesiones de demostración no sustituye la autenticación de usuarios de un servicio real.
