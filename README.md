# MoneyTracker

Aplicación web de gestión de finanzas personales desarrollada con React, Vite y Bootstrap.

## Estado actual

El repositorio contiene la estructura inicial del frontend. Las funcionalidades se implementarán siguiendo los issues existentes, una a una. Todavía no hay persistencia, autenticación ni datos financieros.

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
npm run lint
npm run build
```

## Firebase

1. Crea un proyecto en Firebase Console y registra una aplicación web.
2. Activa Authentication con el proveedor anónimo y crea una base de datos de Cloud Firestore.
3. Copia `.env.example` como `.env` y completa los valores de configuración del cliente Firebase.
4. Publica las reglas con Firebase CLI: `firebase deploy --only firestore:rules`.

Las variables `VITE_FIREBASE_*` forman parte del bundle público del frontend; no son contraseñas. La seguridad depende de Authentication y de las reglas de Firestore. No habilites reglas públicas.

La integración de lectura y escritura se completará en los issues de persistencia. Aún no se ha verificado una conexión con un proyecto Firebase real.

## Tipos de cambio

La sección de divisas consulta `open.er-api.com` sin API key. La respuesta incluye la hora de actualización del proveedor. El servicio puede limitar o interrumpir peticiones y sus datos no son en tiempo real; la conversión debe tratarse como informativa. La aplicación muestra un error si el servicio no está disponible y no inventa resultados.

## Tecnologías

- React para la interfaz.
- Vite para el desarrollo y la compilación.
- Bootstrap para estilos y utilidades responsive.
- Firebase Authentication y Cloud Firestore para la persistencia prevista.
- ExchangeRate-API Open Access para tipos de cambio.

Las funcionalidades financieras y el despliegue se documentarán cuando se implementen y verifiquen en sus issues correspondientes.
