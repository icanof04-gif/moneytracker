# MoneyTracker

## Documentación técnica

**Estado del documento:** borrador actualizado al 28 de diciembre de 2026.  
**Autor:** Izan (según la autoría de los commits locales; confirmar los datos académicos).  
**Curso:** pendiente de confirmar.  
**Repositorio:** <https://github.com/icanof04-gif/moneytracker>  
**Aplicación desplegada:** pendiente. URL prevista: <https://icanof04-gif.github.io/moneytracker/>.

> Este documento sigue el índice de la actividad. No se deben presentar como terminadas las partes marcadas como pendientes. Antes de entregar, completar curso, datos personales, capturas, configuración de Firebase y resultado del despliegue.

## 1. Portada e identificación

- **Proyecto:** MoneyTracker.
- **Autor:** Izan (pendiente de confirmar el nombre formal que debe figurar).
- **Curso:** pendiente de confirmar.
- **Fecha:** 15 de diciembre de 2026.
- **Repositorio:** <https://github.com/icanof04-gif/moneytracker>.
- **URL pública:** pendiente de despliegue y verificación.

## 2. Introducción

MoneyTracker es una aplicación web para organizar ingresos y gastos personales. Su objetivo es reunir en una interfaz sencilla el registro de movimientos, su clasificación y un resumen financiero.

La aplicación está dirigida a una persona que quiera consultar de manera clara sus movimientos y su balance. El alcance académico incluye una interfaz responsive, persistencia remota con Firebase, una API pública de tipos de cambio, pruebas y despliegue mediante GitHub Pages.

El proyecto se desarrolla con React y Bootstrap, siguiendo los issues existentes del repositorio. La persistencia está implementada en el código, pero no se ha conectado todavía a un proyecto Firebase real.

## 3. Objetivos y alcance

### Objetivos

- Registrar ingresos y gastos con concepto, importe, categoría, fecha y descripción opcional.
- Consultar, filtrar, editar y eliminar movimientos.
- Calcular balance, ingresos, gastos y estadísticas a partir de movimientos reales.
- Consultar tipos de cambio desde un servicio público.
- Mantener una arquitectura modular y una interfaz responsive.
- Documentar el proceso y preparar el despliegue en GitHub Pages.

### Alcance implementado localmente

- Estructura inicial React/Vite y Bootstrap.
- Navegación con rutas para Dashboard, ingresos, gastos, movimientos, estadísticas y divisas.
- Formularios de ingresos y gastos con validaciones y protección frente a doble envío.
- Historial con filtros y búsqueda, edición y eliminación con confirmación.
- Categorías centralizadas con identificador, nombre, tipo, color e icono.
- Cálculos y gráficos de estadísticas.
- Servicio de tipos de cambio `open.er-api.com`.
- Código de cliente Firebase, autenticación anónima, operaciones Firestore y reglas de seguridad.
- Workflow de GitHub Actions y configuración de Vite preparada para GitHub Pages.

### Pendiente o fuera del alcance verificado

- Crear/configurar el proyecto real de Firebase, completar `.env` y comprobar lecturas y escrituras en Firestore.
- Publicar las reglas de Firestore en Firebase.
- Configurar Pages y secretos de GitHub, publicar la rama estable y verificar la URL pública.
- No se implementa una sección funcional de presupuestos porque ningún issue específico la incluye.

## 4. Requisitos

### Funcionales

| Requisito | Estado observado |
|---|---|
| Dashboard con totales y movimientos recientes | Implementado; muestra ceros y estado vacío sin datos |
| Navegación entre secciones | Implementada con React Router |
| Formularios de ingresos y gastos | Implementados; no permiten guardar hasta configurar Firebase |
| Historial, búsqueda y filtros | Implementados |
| Edición y eliminación con confirmación | Implementadas en el código; operación real pendiente de Firebase |
| Categorías por tipo | Centralizadas y utilizadas por formularios e historial |
| Persistencia en Firestore | Código implementado; conexión real no comprobada |
| Estadísticas y gráficos | Implementados sobre los movimientos recibidos |
| Tipos de cambio | Implementados y consulta real comprobada desde el entorno de desarrollo |
| Despliegue en GitHub Pages | Configuración local preparada; no publicado ni verificado |

### No funcionales

- Diseño con Bootstrap y distribución responsive.
- Validación de concepto, cantidad, categoría y fecha.
- Importes representados como enteros en céntimos para evitar errores de coma flotante.
- Estados de carga, error y vacío en las operaciones e interfaces principales.
- Reglas de Firestore limitadas al usuario autenticado y a sus documentos.
- Variables de Firebase mediante configuración de entorno; no se incluyen valores reales en el repositorio.

La adaptación visual se ha implementado con utilidades responsive de Bootstrap. No se ha documentado una revisión manual completa en dispositivos físicos o tamaños de pantalla concretos.

## 5. Tecnologías utilizadas

| Tecnología | Versión del proyecto | Uso |
|---|---:|---|
| React | 19.3.1 | Componentes e interfaz |
| Vite | 8.4.4 | Servidor de desarrollo y compilación |
| Bootstrap | 5.3.9 | Grid, formularios, botones y estilos responsive |
| React Router DOM | 7.18.7 | Rutas de la aplicación |
| Firebase | 13.5.1 | Authentication anónima y Cloud Firestore |
| Lucide React | 1.92.0 | Iconos de categorías |
| Recharts | 3.11.3 | Gráficos financieros |
| Vitest | 5.1.2 | Pruebas automatizadas |
| Testing Library | 16.3.3 | Pruebas de componentes |
| ExchangeRate-API Open Access | Servicio público | Consulta de tipos de cambio |
| GitHub Actions / Pages | Servicio de GitHub | Automatización y despliegue previsto |

Versiones tomadas del `package.json` y del resultado de instalación local. React, Vite y npm se verificaron en el entorno de desarrollo; la publicación remota no se ha ejecutado.

## 6. Arquitectura y diseño

La aplicación separa páginas, componentes, hooks, contexto, servicios y utilidades:

```text
src/
  components/
    charts/
    dashboard/
    layout/
    transactions/
  config/
  contexts/
  hooks/
  pages/
  services/
  utils/
  App.jsx
  main.jsx
```

- **pages:** vistas completas como Dashboard, Income, Expense, Transactions, Statistics y ExchangeRates.
- **components:** navegación, formularios, historial, tarjetas y gráficos reutilizables.
- **contexts/hooks:** estado compartido de los movimientos y acceso desde las vistas.
- **services:** acceso a Firebase/Firestore y a la API de tipos de cambio.
- **config:** lectura y validación de variables de entorno de Firebase.
- **utils:** categorías, fechas, formato monetario, cálculos y estadísticas.

El flujo de datos previsto es: formulario → contexto → servicio Firestore → suscripción en tiempo real → vistas y estadísticas. No hay datos de demostración ni persistencia en `localStorage`.

La interfaz utiliza un menú responsive, formularios etiquetados, mensajes de error/estado, estados vacíos y gráficos que se adaptan al contenedor. Las rutas están preparadas para el subdirectorio `/moneytracker/`.

Capturas del diseño final todavía pendientes: Dashboard, formularios, historial, edición, estadísticas, Firebase y API.

## 7. Modelo de datos y seguridad

La colección prevista es `transactions`. Cada documento contiene:

| Campo | Tipo | Descripción |
|---|---|---|
| `title` | string | Concepto del movimiento |
| `amountInCents` | integer | Importe en céntimos, mayor que cero |
| `type` | string | `income` o `expense` |
| `category` | string | Identificador de categoría |
| `date` | string | Fecha normalizada `YYYY-MM-DD` |
| `description` | string | Descripción opcional |
| `createdAt` | timestamp | Fecha de creación del documento |
| `updatedAt` | timestamp | Última modificación |
| `userId` | string | UID del usuario de Firebase Authentication |

Se ha elegido autenticación anónima para el alcance actual. Cada cliente consulta únicamente documentos cuyo `userId` coincide con su UID. Las reglas también validan campos, importes, tipo y categorías permitidas. La identidad anónima se asocia a ese navegador; no equivale a una cuenta recuperable en otros dispositivos.

El archivo de reglas está en `firestore.rules` y el mapeo de despliegue en `firebase.json`. **No se han aplicado a un proyecto Firebase real ni probado con el emulador.** No se deben habilitar reglas públicas.

Las variables `VITE_FIREBASE_*` son configuración de cliente y estarán visibles en los recursos compilados; no son contraseñas de servidor. La seguridad depende de Authentication y de las reglas de Firestore. No se deben añadir claves privadas de cuentas de servicio al frontend.

## 8. Integración de API externa

- **Proveedor:** ExchangeRate-API Open Access.
- **Endpoint consultado:** `https://open.er-api.com/v6/latest/{moneda-origen}`.
- **Clave:** no requerida para este endpoint público.
- **Datos utilizados:** moneda base, tasas, hora de última actualización y próxima actualización.
- **Monedas disponibles en la interfaz:** EUR, USD, GBP, JPY, CAD y CHF.
- **Validación:** se comprueba estado HTTP, resultado, moneda base y que la tasa solicitada sea numérica.

Se verificó una respuesta real EUR desde el entorno de desarrollo el 22 de diciembre de 2026. La cotización es informativa, no se presenta como tiempo real ni como asesoramiento financiero. El servicio puede estar temporalmente indisponible; la interfaz muestra el error en lugar de inventar resultados. No se ha establecido una cuota concreta ni se ha comprobado una política de SLA/CORS en todos los navegadores.

Documentación del proveedor: <https://www.exchangerate-api.com/docs/free>.

## 9. Gestión del proyecto y flujo de trabajo

El repositorio oficial es <https://github.com/icanof04-gif/moneytracker>. Los issues oficiales son:

1. Configurar la estructura inicial del proyecto React.
2. Diseño del Dashboard principal.
3. Sistema de navegación.
4. Formulario para registrar ingresos.
5. Formulario para registrar gastos.
6. Listado e historial de movimientos.
7. Edición y eliminación de movimientos.
8. Sistema de categorías.
9. Configuración e integración de Firebase.
10. Guardar y recuperar movimientos en Firebase.
11. Estadísticas y gráficos financieros.
12. Integración de API externa.
13. Pruebas y corrección de errores.
14. Despliegue en GitHub Pages.

Se trabajó en la rama `dev` con commits separados y mensajes Conventional Commits referenciando cada issue. Al actualizar este documento, la rama `dev` está publicada en `origin` con 17 commits por delante de `main` y existe el Pull Request #15 en estado borrador hacia `main`. Los issues #1-#14 siguen abiertos y sin etiquetas; se cerrarán al fusionar el PR y completar las verificaciones pendientes de Firebase y despliegue.

## 10. Despliegue

La configuración local contempla:

- `base: '/moneytracker/'` en Vite.
- Recuperación de rutas SPA con `public/404.html`.
- Workflow `.github/workflows/deploy.yml`, que instala dependencias, ejecuta tests y lint, valida variables Firebase, construye y publica `dist`.
- Publicación al actualizar `main`, con despliegue mediante GitHub Actions.

URL prevista: <https://icanof04-gif.github.io/moneytracker/>.

**Estado real:** no se ha ejecutado el workflow ni se ha verificado la URL. Para desplegar hace falta subir los commits mediante el flujo acordado, configurar GitHub Pages para Actions y añadir los secretos de configuración Firebase indicados en el workflow. No afirmar que está publicado hasta comprobarlo.

## 11. Manual de usuario

### Ejecución local

1. Instalar Node.js y npm.
2. Desde el directorio del proyecto, ejecutar `npm install`.
3. Ejecutar `npm run dev` y abrir la URL que muestra Vite.
4. Sin `.env`, la aplicación informa de las variables de Firebase ausentes y desactiva el guardado. El dashboard muestra cero y estados vacíos.

### Uso funcional una vez conectado Firebase

1. Abrir **Ingresos** o **Gastos** y completar concepto, importe, categoría y fecha.
2. Guardar el movimiento; el sistema valida los campos y evita envíos simultáneos.
3. Consultarlo en **Movimientos**, donde se puede buscar y filtrar.
4. Editarlo desde su fila o eliminarlo confirmando la acción.
5. Revisar los totales y gráficos en **Dashboard** y **Estadísticas**.
6. En **Divisas**, seleccionar cantidad y monedas y solicitar la conversión.

## 12. Pruebas realizadas

Comandos ejecutados localmente:

```text
npm test       -> 19 pruebas aprobadas en 8 archivos
npm run lint   -> correcto
npm run build  -> correcto, con advertencia de tamaño en algunos chunks
```

También se comprobó el preview local: `/moneytracker/` y `/moneytracker/transactions` respondieron HTTP 200. La consulta pública EUR→USD devolvió una tasa numérica y fecha de actualización.

Las pruebas automatizadas cubren cálculos, estadísticas por periodo/categoría, validaciones de formulario (incluidos importes con más de dos decimales y fechas imposibles), doble envío, estados vacíos, navegación responsive y respuesta/errores del servicio de divisas.

**Pendiente:** pruebas de CRUD contra Firestore real o emulador, reglas de seguridad desplegadas, comprobación visual en móvil/tablet, workflow remoto y despliegue público. No se presentan esas pruebas como realizadas.

## 13. Problemas encontrados y soluciones

- **Faltan valores Firebase:** no existe `.env` local. La aplicación no inventa configuración y muestra el nombre de las variables requeridas. Solución pendiente: crear/configurar proyecto Firebase y completar el archivo local.
- **Protección de datos:** se eligió autenticación anónima y se añadieron reglas por propietario; falta desplegarlas y verificar permisos.
- **Bundle de producción grande:** al añadir Firebase y gráficos aparece una advertencia de tamaño en algunos chunks. Auth/Firestore y las estadísticas están cargados bajo demanda; conviene completar una optimización adicional si la advertencia se considera limitante.
- **Sin despliegue comprobable:** la configuración Pages está preparada, pero no hay secretos ni ejecución remota confirmada.

## 14. Mejoras futuras y conclusiones

### Mejoras futuras

- Probar reglas y CRUD con Firebase Emulator y después con un proyecto de prueba.
- Añadir una forma de autenticación recuperable si se requiere sincronizar movimientos entre dispositivos.
- Probar accesibilidad y diseño en tamaños móviles reales.
- Añadir paginación si el historial crece y documentar límites del proveedor de divisas.
- Completar capturas del manual y la verificación de GitHub Pages.
- Valorar la funcionalidad de presupuestos si se añade un issue aprobado.

### Conclusión

La base de la aplicación y las funciones de interfaz, cálculos, categorías, gráficos y consulta de divisas están implementadas localmente. La persistencia y el despliegue tienen código preparado, pero el proyecto no debe considerarse terminado hasta conectar Firebase, probar las reglas, publicar los cambios mediante el flujo de GitHub y verificar la aplicación desplegada.

## 15. Bibliografía y recursos

- React: <https://react.dev/>.
- Vite: <https://vite.dev/guide/>.
- Bootstrap: <https://getbootstrap.com/docs/>.
- React Router: <https://reactrouter.com/>.
- Firebase Authentication: <https://firebase.google.com/docs/auth>.
- Cloud Firestore: <https://firebase.google.com/docs/firestore>.
- Reglas de seguridad de Firestore: <https://firebase.google.com/docs/firestore/security/get-started>.
- Recharts: <https://recharts.org/>.
- Lucide: <https://lucide.dev/>.
- ExchangeRate-API Open Access: <https://www.exchangerate-api.com/docs/free>.
- GitHub Pages: <https://docs.github.com/pages>.
- GitHub Actions para Pages: <https://docs.github.com/actions/deployment/deploying-to-github-pages>.

## Anexo. Defensa oral de 3–5 minutos

1. **Presentación:** MoneyTracker es una aplicación para registrar y consultar ingresos y gastos personales.
2. **Demostración:** mostrar dashboard, formulario, historial y filtros; usar datos reales de Firebase solo después de conectar el proyecto.
3. **Tecnologías:** explicar React, Bootstrap, Vite, Firestore, la API pública y GitHub Actions.
4. **Decisiones y problemas:** explicar importes en céntimos, autenticación anónima, reglas por usuario y la configuración externa pendiente.
5. **Cierre:** resumir qué funciona, qué falta verificar y qué se mejoraría.

Preparar una grabación o capturas de la aplicación real antes de la defensa; no sustituirlas por datos inventados.

## Elementos de entrega solicitados por la actividad

1. **Google Doc de documentación con permiso de editor:** pendiente de crear en la cuenta del alumno. Este archivo local puede importarse o copiarse en Google Docs.
2. **Enlace a la conversación de IA:** pendiente de copiar el enlace de esta conversación.
3. **Repositorio de GitHub:** <https://github.com/icanof04-gif/moneytracker>.
4. **Material de defensa (presentación, vídeo o Canva):** pendiente de preparar y enlazar.

La actividad pondera documentación técnica (40 %), aplicación (40 %) y defensa (20 %). No se deben marcar como entregados los enlaces o materiales pendientes.
