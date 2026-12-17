# Guion del video (3 a 5 minutos)

## 0:00 - 0:25 | Presentación

"Mi proyecto es Pase, una aplicación para eventos y entradas QR. El objetivo es crear un evento, emitir una entrada y demostrar que el mismo código QR no permite dos ingresos. La aplicación usa Node.js, Docker y PostgreSQL en Supabase."

## 0:25 - 1:05 | Versión local y mejora

1. Abrir la aplicación local en `http://localhost:3000`.
2. Mostrar la mejora: al registrar un QR ya utilizado aparece el mensaje **Esta entrada ya se utilizó. Se rechazó el segundo ingreso.**
3. Explicar la regla: `tickets.eventId` relaciona cada entrada con `events.id`; el código debe pertenecer al evento y `checkedIn` debe estar en `false`.

Frase sugerida:

"La mejora agrega la validación de ingreso único. Primero se verifica que el código pertenezca al evento y después se marca la entrada como utilizada. Si se vuelve a leer, la operación se rechaza."

## 1:05 - 1:45 | Formulario, API y Supabase

1. Crear un evento ficticio, por ejemplo `Conferencia DevOps`, con aforo 1.
2. Emitir una entrada para `Invitado de prueba`.
3. Mostrar el QR o el código generado.
4. Mostrar en las herramientas del navegador la respuesta de `/api/workspace`.
5. Abrir Supabase y mostrar el registro de `events` y el registro relacionado de `tickets`.

Frase sugerida:

"El mismo evento aparece en el formulario, en la respuesta de la API y en Supabase. La relación se establece con `tickets.eventId = events.id`: así la entrada queda conectada con el evento al que pertenece."

### Cómo encontrar `/api/workspace` durante la grabación

La ruta no aparece como un botón dentro de la interfaz. Es la API interna que usa el formulario para leer y guardar el espacio de trabajo.

1. Iniciar la aplicación desde la carpeta del proyecto:

```text
npm start
```

2. Abrir `http://localhost:3000`.
3. Presionar `F12` y abrir la pestaña **Network / Red**.
4. Activar **Preserve log / Conservar registro** y recargar con `Ctrl+R`.
5. En el filtro de Network escribir `workspace`.
6. Aparecerá una solicitud `GET /api/workspace`. Seleccionarla y mostrar **Response / Respuesta**: allí se ve `revision` y `data`.
7. Volver a la pestaña de la aplicación y pulsar **Crear evento**. Completar nombre, fecha y aforo; luego pulsar **Crear evento**.
8. En Network aparecerá una solicitud `PUT /api/workspace`. Abrir **Payload / Carga** para mostrar el objeto `revision` y `data.events`.
9. Pulsar **Emitir entrada**, escribir el alias del participante y confirmar. En la siguiente solicitud `PUT` se observa `data.tickets`, incluyendo `eventId`, `code` y `checkedIn:false`.
10. Abrir **Validar código**, usar el mismo código una vez y revisar otro `PUT`: ahora `checkedIn:true`.
11. Repetir el mismo código. La interfaz muestra **Esta entrada ya se utilizó. Se rechazó el segundo ingreso.**; esta segunda lectura no debe generar un guardado válido.

Si se quiere mostrar la API directamente, abrir una pestaña nueva con `http://localhost:3000/api/workspace`. La respuesta es JSON. Para producción se puede usar `https://is505-qr-examen.vercel.app/api/workspace`.

La solicitud del navegador llega a `api/workspace.js`. El servidor valida la sesión y llama internamente a Supabase mediante `server/db.mjs`; por eso en Network se muestra `/api/workspace` y no la URL de Supabase.

### Cómo mostrar la relación en Supabase

1. Abrir el proyecto `modelado_agil` en Supabase.
2. Entrar a **SQL Editor** y ejecutar esta consulta de lectura:

```sql
select
  e.id as event_id,
  e.name as event_name,
  t.id as ticket_id,
  t.name as attendee,
  t.code,
  t."eventId",
  t."checkedIn"
from pase.events e
join pase.tickets t
  on t.space = e.space
 and t."eventId" = e.id
order by e.position, t.position;
```

3. Mostrar que `tickets.eventId` tiene el mismo valor que `events.id`.
4. Explicar que esa coincidencia conecta la entrada con el evento que la emitió.

No mostrar `.env.local`, contraseñas, tokens ni claves en el video.

## 1:45 - 2:30 | Docker

En la terminal ejecutar:

```text
docker build -t pase:local .
docker run --rm --name pase-local -p 3000:3000 --env-file .env.local pase:local
```

Abrir nuevamente `http://localhost:3000`, consultar el evento y demostrar que los datos siguen disponibles. Detener y volver a ejecutar el contenedor para mostrar que los datos permanecen en Supabase.

Frase sugerida:

"El contenedor solo ejecuta la aplicación; los datos permanecen en Supabase. Por eso el evento y la entrada siguen disponibles después de reiniciar Docker."

## 2:30 - 3:05 | Regla del QR

1. Escanear o introducir el código una primera vez.
2. Mostrar el resultado aceptado y el cambio a `checkedIn: true`.
3. Repetir exactamente el mismo código.
4. Mostrar el rechazo del segundo ingreso.

Frase sugerida:

"El primer ingreso fue aceptado. Al repetir el mismo código para el mismo evento, la aplicación detecta que `checkedIn` ya es verdadero y bloquea el segundo ingreso."

## 3:05 - 3:40 | Pruebas y CI

Ejecutar:

```text
npm test
npm run build
```

Mostrar que pasan la prueba de la API, la prueba propia del ingreso único y la compilación.

Frase sugerida:

"La prueba propia comprueba el caso principal del proyecto: el primer ingreso funciona y el segundo con el mismo QR es rechazado. Si esta prueba falla, el pipeline debe detenerse antes de publicar."

## 3:40 - 4:20 | Commit y publicación

Cuando se autorice trabajar con el repositorio y Vercel, mostrar en la terminal el commit corto `[COMMIT]`, el push a la rama de producción y la ejecución del pipeline. Después abrir la URL pública, recargar, crear un dato ficticio y repetir la prueba del QR.

Frase sugerida:

"Este es el mismo commit que pasó las pruebas y llegó al despliegue. La versión publicada conserva la mejora y guarda el dato en Supabase."

## Cierre

"Con esto se demuestra el flujo completo: formulario local, API, relación entre eventos y entradas, persistencia en Supabase, ejecución en Docker, prueba de ingreso único y, cuando se habilite la publicación, el recorrido del mismo cambio por CI y CD."

