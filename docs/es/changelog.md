---
title: "Novedades y hoja de ruta"
description: "Qué cambia en Sword 0.7 respecto a 0.6 y el trabajo previsto para las próximas versiones."
outline: [2, 3]
---

# Novedades y hoja de ruta

## Hoja de ruta

- Estabilizar y publicar el CLI bajo la versión 0.7.0.

- Añadir soporte para NATS JetStream

- Añadir soporte para los adapters de socketioxide

- Añadir suite de testing para cada tipo de aplicación

- Añadir soporte a _dynamic dispatch_ en el sistema de inyección de dependencias

## 0.7

### Añadido

- Sistema de plugins: integraciones reutilizables que se registran en el mismo contenedor que los módulos. [Ver la guía de plugins](/es/0.7/fundamental-concepts/plugins)

- Configuración opcional: una sección puede faltar y se usa su valor por defecto. [Ver configuración opcional](/es/0.7/fundamental-concepts/configuration)

- Scalar UI: segunda interfaz para la documentación de la API, alternativa a Swagger. [Ver OpenAPI](/es/0.7/practical-guides/web/openapi)

### BREAKING CHANGES

- gRPC: la clave `service` de la macro `#[controller]` pasa a llamarse `server`.

  ```rust
  // Antes
  #[controller(kind = Controller::Grpc, service = UserGrpcServiceServer)]

  // Después
  #[controller(kind = Controller::Grpc, server = UserGrpcServiceServer)]
  ```

  :::info ¿Por qué?
  El valor que recibe la clave es el servidor que genera Tonic, no el servicio del contrato. Con el nombre anterior se confundía con el trait que implementa el controlador.
  :::

  [Ver controladores gRPC](/es/0.7/practical-guides/grpc/controllers)

- Layers: el crate `sword-layers` desaparece y cada motor trae las suyas como features de `sword`.

  ```toml
  # Antes
  sword-layers = { version = "0.6", features = ["compression"] }

  # Después
  sword = { version = "0.7", features = ["web", "web-compression"] }
  ```

  :::info ¿Por qué?
  El crate `sword-layers` obligaba a mantener una capa común a todos los motores y arrastraba axum y tower a `sword-core`. Ahora cada motor se queda con sus propias layers y las opcionales pasan a features del tipo de aplicación, así que sólo se compila lo que necesitas.
  :::

  [Ver layers de Tower](/es/0.7/practical-guides/web/layers)

### Corregido

- Archivos estáticos: el servidor conserva su propio `404.html`.

## 0.6

### Añadido

- Eventos NATS: transporte con grupos de cola, autenticación y TLS. [Ver eventos NATS](/es/0.6/practical-guides/events/nats/)

- Clientes gRPC: clientes declarados en el TOML e inyectables en componentes. [Ver clientes gRPC](/es/0.6/practical-guides/grpc/clients)

- Validación de configuración: las secciones se comprueban al arrancar y los errores se reportan como diagnósticos. [Ver validación](/es/0.6/fundamental-concepts/configuration#validacion)

### BREAKING CHANGES

- Featuras de validación: `validation-validator` se divide en `web-validator` y `socketio-validator`.

  ```toml
  # Antes
  sword = { version = "0.5", features = ["validation-validator"] }

  # Después
  sword = { version = "0.6", features = ["web", "web-validator"] }
  ```

  :::info ¿Por qué?
  La feature anterior activaba el validador de web y el de Socket.IO a la vez. Al separarlas, cada motor tiene la suya.
  :::

  [Ver tipos de aplicación](/es/0.6/introduction/application-types)

### Cambiado

- Arranque: los logs de registro de layers y motores pasan a nivel debug.
