# MoneyTracker

Aplicación web para gestionar finanzas personales. Está desarrollada con React, Vite y Bootstrap, y permite registrar ingresos y gastos, consultar movimientos, ver estadísticas y convertir divisas.

## Aplicación publicada

https://icanof04-gif.github.io/moneytracker/

La aplicación se publica en GitHub Pages mediante GitHub Actions cuando se actualiza la rama `main`.

## Funcionalidades

- Dashboard con resumen de ingresos, gastos y balance.
- Registro de ingresos y gastos con categoría, fecha y validación.
- Historial de movimientos con búsqueda y filtros.
- Edición y eliminación de movimientos.
- Estadísticas y gráficos.
- Conversión de divisas mediante ExchangeRate-API Open Access.
- Persistencia de los movimientos en Cloud Firestore.

## Requisitos

- Node.js 24.12 o posterior.
- npm.

## Instalación y ejecución local

```bash
npm install
npm run dev
```

Crea un archivo `.env` en la carpeta principal del proyecto, junto a `package.json`, usando los valores de tu aplicación web de Firebase. Usa `.env.example` como plantilla. No subas `.env` a GitHub.

## Comprobaciones

```bash
npm test
npm run lint
npm run build
```

Las pruebas automatizadas ejecutadas aprobaron 19 pruebas en 8 archivos. El lint terminó sin errores. La compilación terminó correctamente y mostró una advertencia sobre el tamaño de algunos archivos JavaScript.

## Firebase

La aplicación usa Firebase Authentication con acceso anónimo y Cloud Firestore. Los movimientos se guardan en la colección `transactions` y las reglas del archivo `firestore.rules` limitan el acceso a los documentos del usuario autenticado.

Las reglas se publicaron en el proyecto Firebase. También se probó manualmente la creación, edición y eliminación de un ingreso desde la aplicación local.

Para ejecutar el proyecto localmente, crea un `.env` con estas variables:

```text
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_APP_ID=
```

No incluyas los valores reales de `.env` en este README. Las variables de configuración del cliente no son contraseñas de servidor; la seguridad depende de Authentication y de las reglas de Firestore. No publiques claves de cuentas de servicio ni habilites reglas públicas.

Para desplegar las reglas con Firebase CLI:

```bash
firebase deploy --only firestore:rules
```

## Tipos de cambio

La sección de divisas consulta `open.er-api.com` sin API key. El servicio devuelve las tasas y la fecha de actualización. La conversión es informativa y puede no reflejar una cotización en tiempo real. Si el servicio no está disponible, la aplicación muestra un error.

## Despliegue en GitHub Pages

La aplicación está publicada en:

https://icanof04-gif.github.io/moneytracker/

El workflow `.github/workflows/deploy.yml` ejecuta las pruebas, el lint y la compilación antes de publicar `dist`. Se activa al actualizar `main`.

La configuración de Firebase para GitHub Actions se guarda en los secrets del repositorio:

- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_APP_ID`

No guardes esos valores en el código ni subas el archivo `.env`.

## Tecnologías

- React para la interfaz.
- Vite para el desarrollo y la compilación.
- Bootstrap para los estilos y el diseño adaptable.
- React Router para la navegación.
- Firebase Authentication y Cloud Firestore para la autenticación y persistencia.
- Recharts para los gráficos.
- ExchangeRate-API Open Access para los tipos de cambio.
- GitHub Actions y GitHub Pages para la automatización y publicación.
