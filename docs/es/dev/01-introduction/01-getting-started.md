---
title: "Iniciando"
description: "Crea un proyecto de Sword con el CLI, desde cero o ejecutando los ejemplos del repositorio."
outline: [2, 3]
---

# Iniciando con Sword

Puedes crear un proyecto con el CLI `sword`, empezar desde un crate vacío o ejecutar los ejemplos del repositorio de GitHub. Cada ejemplo está diseñado para mostrar una parte concreta del framework y ayudarte a entender cómo funciona.

## Crear un proyecto con el CLI

El CLI crea el proyecto, la configuración, el módulo shared y, cuando el tipo de aplicación lo usa, el sistema base de errores. Instálalo desde el repositorio:

```bash
cargo install --git https://github.com/sword-web/sword sword-cli
```

Después crea un proyecto web:

```bash
sword new hello-sword
cd hello-sword
cargo run
```

El comando pregunta el tipo de aplicación y la estructura. Para otro tipo o una estructura con módulo, pasa las opciones:

```bash
sword new hello-sword --kind grpc
sword new hello-sword --module users
```

El proyecto generado depende de la versión de Sword que trae el CLI. Si quieres probar cambios sin publicar de `main`, usa el camino manual de abajo. Consulta [Sword CLI](/es/dev/introduction/sword-cli) para ver todos los comandos.

## Crear un proyecto a mano

Esta versión es la documentación de desarrollo, puedes utilizarla directamente desde el enlace y rama del repositorio en GitHub. El framework necesita un archivo de configuración: `Application::builder()` busca `config/config.toml` y falla si no existe.

```bash
cargo new hello-sword
cd hello-sword
cargo add sword --git https://github.com/sword-web/sword --branch main --features web
```

Crea `config/config.toml`:

```toml
[application]
name = "Hello Sword"

[web]
port = 3000
```

Reemplaza `src/main.rs` con:

```rust
use sword::prelude::*;
use sword::web::*;

#[controller(kind = Controller::Web, path = "/hello")]
struct HelloController;

impl HelloController {
    #[get("/")]
    async fn hello(&self) -> WebResult {
        Ok(JsonResponse::Ok().message("Hello from Sword"))
    }
}

struct AppModule;

impl Module for AppModule {
    fn register_controllers(controllers: &ControllerRegistry) {
        controllers.register::<HelloController>();
    }
}

#[sword::main]
async fn main() -> Result<(), Error> {
    let app = Application::builder()?
        .with_module::<AppModule>()
        .build()?;

    app.run().await
}
```

Ejecútalo y consulta el endpoint:

```bash
cargo run
curl http://localhost:3000/hello
```

```json
{ "code": 200, "success": true, "message": "Hello from Sword" }
```

## Ejecutar el ejemplo web

El ejemplo `web` es el más completo. No necesita nada más que una toolchain de Rust: los datos viven en una base SQLite en memoria que se crea al arrancar.

```bash
git clone https://github.com/sword-web/sword.git
cd sword/examples/web
cargo run
```

La API se sirve bajo el prefijo `/api`:

```bash
curl http://localhost:8081/api/users
```

El mismo ejemplo incluye un cliente de navegador en `http://localhost:8081/api/static/`, que ejercita los endpoints CRUD y el stream SSE sin configuración adicional.

## Ejemplos

Puedes encontrar los ejemplos en el repositorio en [GitHub](https://github.com/sword-web/sword/tree/main/examples)

### Ejemplo de aplicación Web

Es el ejemplo más directo para entender el flujo base de una API REST basada en `axum` con Sword.

[Ver en GitHub](https://github.com/sword-web/sword/tree/main/examples/web)

### Ejemplo de aplicación Socket.IO

Ejemplo centrado en la integración Socket.IO con Sword, tomando como base el crate `socketioxide`.

[Ver en GitHub](https://github.com/sword-web/sword/tree/main/examples/socketio)

### Ejemplo de aplicación gRPC

Ejemplo centrado en la integración gRPC con Sword, tomando como base el crate `tonic`.

[Ver en GitHub](https://github.com/sword-web/sword/tree/main/examples/grpc)

### Ejemplo de aplicación con eventos

Este ejemplo publica y consume eventos por dos transportes a la vez: en memoria para los eventos que se quedan en el proceso, y NATS para los que salen de él. Necesita un broker NATS para ejecutarse.

[Ver en GitHub](https://github.com/sword-web/sword/tree/main/examples/events)

### Ejemplo de aplicación con jobs

Este ejemplo muestra los tres tipos de programación: una expresión cron, un intervalo fijo y una tarea de una sola ejecución con retardo.

[Ver en GitHub](https://github.com/sword-web/sword/tree/main/examples/jobs)
