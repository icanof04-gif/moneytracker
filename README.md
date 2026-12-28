# MoneyTracker

Aplicación web de gestión de finanzas personales desarrollada con React, Vite y Bootstrap.

## Estado actual

La aplicación incluye dashboard, formularios de ingresos y gastos, historial con filtros, edición/eliminación, categorías, estadísticas y conversión de divisas. Los movimientos usan Firestore cuando Firebase está configurado. Sin variables `.env`, la aplicación muestra el error y bloquea las operaciones; no usa datos de demostración ni `localStorage` como sustituto.

## Requisitos

- Node.js 22.12 o posterior
- npm

## Instalación y ejecución

```bash
npm install
npm run dev
```

Vite mostrará la dirección local para abrir en el navegador.

## Comprobaciones

```bash
npm test
npm run lint
npm run build
```

## Firebase

1. Crea un proyecto en Firebase Console y registra una aplicación web.
2. Activa Authentication con el proveedor anónimo y crea una base de datos de Cloud Firestore.
3. Copia `.env.example` como `.env` y completa los valores de configuración del cliente Firebase.
4. Publica las reglas con Firebase CLI: `firebase deploy --only firestore:rules`.

Las variables `VITE_FIREBASE_*` forman parte del bundle público del frontend; no son contraseñas. La seguridad depende de Authentication y de las reglas de Firestore. No habilites reglas públicas.

La integración de lectura y escritura está implementada, pero aún no se ha verificado con un proyecto Firebase real. Para validarla hacen falta las variables del proyecto y desplegar las reglas.

## Tipos de cambio

La sección de divisas consulta `open.er-api.com` sin API key. La respuesta incluye la hora de actualización del proveedor. El servicio puede limitar o interrumpir peticiones y sus datos no son en tiempo real; la conversión debe tratarse como informativa. La aplicación muestra un error si el servicio no está disponible y no inventa resultados.

## Despliegue en GitHub Pages

La aplicación está preparada para `https://icanof04-gif.github.io/moneytracker/`. El workflow de GitHub Actions prueba, valida y publica `dist` cuando se actualiza `main`. Para que el despliegue funcione:

1. Configura GitHub Pages para publicar mediante GitHub Actions.
2. Añade los secretos `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID` y `VITE_FIREBASE_APP_ID` al repositorio.
3. Activa Authentication anónima en Firebase y publica `firestore.rules`.

El despliegue remoto no se ha ejecutado ni verificado desde este entorno.

## Tecnologías

- React para la interfaz.
- Vite para el desarrollo y la compilación.
- Bootstrap para estilos y utilidades responsive.
- Firebase Authentication y Cloud Firestore para la persistencia prevista.
- ExchangeRate-API Open Access para tipos de cambio.

El estado de cada integración externa se mantendrá actualizado aquí cuando se verifique.
