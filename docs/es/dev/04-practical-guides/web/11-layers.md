---
title: "Layers de Tower"
description: "Compresión, CORS, archivos estáticos, seguridad y límites de request en el engine web."
outline: [2, 3]
keywords:
  [
    "compression",
    "cors",
    "serve-dir",
    "static files",
    "helmet",
    "body limit",
    "timeout",
    "cookies",
    "tower layers",
    "sword configuration",
  ]
---

# Layers de Tower

Las layers de Tower procesan las requests y respuestas del engine web. Sword incluye layers para compresión, CORS, archivos estáticos, seguridad, límites de request y logging. Algunas se habilitan con features `web-*` y otras se configuran desde TOML.

## Compresión

La compresión reduce el tamaño de las respuestas antes de enviarlas. Se habilita con la feature `web-compression` y se configura con la sección `[compression]`.

```toml
[compression]
algorithms = ["gzip", "br"]
```

La clave `algorithms` acepta una lista de estos algoritmos.

| Algoritmo | Nota                              |
| --------- | --------------------------------- |
| `gzip`    | Ampliamente soportado             |
| `br`      | Brotli, mejor ratio de compresión |
| `deflate` | Algoritmo legacy                  |
| `zstd`    | Algoritmo rápido y moderno        |

La compresión envuelve a CORS, así que también comprime las respuestas de preflight.

## CORS

CORS permite que aplicaciones de otros orígenes consuman la API. Se habilita con la feature `web-cors` y se configura con la sección `[cors]`.

```toml
[cors]
allow-origins = ["*"]
allow-methods = ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS", "HEAD"]
```

Las opciones disponibles son las siguientes.

| Opción              | Descripción                                       |
| ------------------- | ------------------------------------------------- |
| `allow-origins`     | Lista de orígenes permitidos o `["*"]` para todos |
| `allow-methods`     | Métodos HTTP a permitir                           |
| `allow-headers`     | Headers personalizados permitidos                 |
| `allow-credentials` | Habilita compartir credenciales                   |
| `max-age`           | Segundos para cachear la respuesta preflight      |

## Servidor de archivos estáticos

El servidor de archivos estáticos publica un directorio bajo una ruta. Se habilita con la feature `web-servedir` y se configura con la sección `[serve-dir]`.

```toml
[serve-dir]
static-dir = "public"
router-path = "/static"
```

| Clave                   | Descripción                                                           | Por defecto |
| ----------------------- | --------------------------------------------------------------------- | ----------- |
| `static-dir`            | Directorio a servir                                                   | `"public"`  |
| `router-path`           | Prefijo de ruta URL                                                   | `"/static"` |
| `compression-algorithm` | Soporte de archivos pre-comprimidos (`br`, `gzip`, `deflate`, `zstd`) | —           |
| `chunk-size`            | Tamaño de chunk en streaming (p. ej. `"64KB"`)                        | —           |
| `not-found-file`        | Archivo 404 personalizado                                             | —           |

## Helmet

Helmet agrega headers de seguridad a las respuestas. Se habilita con la feature `web-helmet` y se aplica manualmente sobre el router.

```toml
[dependencies]
sword = { git = "https://github.com/sword-web/sword", branch = "main", features = ["web", "web-helmet"] }
```

```rust
use sword::prelude::*;
use sword::web::helmet::*;

let helmet = Helmet::builder()
    .with_header(XContentTypeOptions::nosniff())
    .with_header(XXSSProtection::on())
    .build()
    .expect("failed to build helmet layer");

let app = Application::builder()?
    .with_module::<SomeModule>()
    .build()?
    .with_router(|router| router.layer(helmet));
```

## Límites, cookies y logging

El body limit rechaza las requests que superan el tamaño máximo. El timeout corta las requests que tardan más de lo configurado. Ambos se ajustan en `[web]`.

```toml
[web]
body-limit = "2MB"
request-timeout = { enabled = true, timeout = "30s" }
```

Las cookies se leen en cada request. El logger de acceso registra cada request y el request ID asigna un identificador para correlacionar los logs.

El logger se configura en `[web.logger]`. [Ver access logger](/es/dev/practical-guides/web/access-logger)

## Layers personalizadas

`Application::with_router` recibe el router antes de que se le adjunte el estado y devuelve el router modificado. Sirve para añadir una layer de Tower, un servicio o un fallback.

```rust
use tower_http::cors::*;

let cors_layer = CorsLayer::new()
    .allow_origin(Any)
    .allow_methods(vec!["GET", "POST"]);

let app = Application::builder()?
    .with_module::<SomeModule>()
    .build()?
    .with_router(|router| router.layer(cors_layer));
```

Estas layers envuelven al resto del engine, así que pueden modificar cualquier request o respuesta.
