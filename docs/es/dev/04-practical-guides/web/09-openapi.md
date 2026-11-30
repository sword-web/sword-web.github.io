---
title: "OpenAPI"
description: "Sirve especificaciones OpenAPI y monta una interfaz de referencia interactiva (Swagger UI o Scalar) con cero código. Solo agrega configuración."
outline: [2, 3]
keywords:
  ["openapi", "swagger", "swagger ui", "scalar", "api documentation", "spec", "yaml", "json", "sword web"]
---

# OpenAPI

Puedes servir especificaciones OpenAPI y montar una interfaz de referencia interactiva con **cero código**, solo habilita una feature y agrega la configuración. Puedes elegir entre Swagger UI y Scalar.

## Configuración

Agrega la sección `[web.openapi]` en `config/config.toml`:

```toml
[web.openapi]
title = "My API"
version = "1.0.0"
spec-file-paths = ["config/openapi.yaml", "config/openapi-test.yaml"]
```

:::info Nota sobre la ruta de la especificación
Si tienes un `router-prefix` configurado este afectará la ruta de la especificación.
:::

## Múltiples especificaciones

Puedes servir múltiples archivos de especificación, cada uno obtiene su propia entrada en la url y es seleccionable desde el menú desplegable de la interfaz.

## Swagger UI

Swagger UI renderiza la especificación OpenAPI como una interfaz web interactiva que permite visualizar y probar cada endpoint directamente desde el navegador. Habilita la feature `web-swagger-ui`:

```toml
[dependencies]
sword = { git = "https://github.com/sword-web/sword", branch = "main", features = ["web", "web-swagger-ui"] }
```

Consulta la [documentación de Swagger UI](https://swagger.io/tools/swagger-ui/) para conocer sus opciones de personalización.

## Scalar

Scalar renderiza la misma especificación OpenAPI con una interfaz interactiva moderna, temas personalizables y un cliente integrado para probar las requests. Habilita la feature `web-scalar-ui`:

```toml
[dependencies]
sword = { git = "https://github.com/sword-web/sword", branch = "main", features = ["web", "web-scalar-ui"] }
```

Consulta la [documentación de Scalar](https://guides.scalar.com/scalar/scalar-api-references) para conocer sus opciones de configuración y temas.

## Rutas

La interfaz se sirve en `/docs`. Si habilitas `web-swagger-ui` y `web-scalar-ui` al mismo tiempo, cada una se monta en su propia ruta. Swagger queda en `/docs/swagger-ui` y Scalar en `/docs/scalar-ui`.
