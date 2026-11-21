---
title: "Aplicación"
description: "Cómo construir, ejecutar y arrancar una aplicación Sword: constructor, instancia y función main."
outline: [2, 3]
---

# La aplicación Sword

El punto central de una aplicación Sword es la estructura `Application`. Esta estructura representa la instancia de tu aplicación y proporciona métodos para construirla, configurarla y ejecutarla.

## Construcción de la Aplicación

Sword usa un patrón constructor para crear aplicaciones. Se implementa en la estructura `ApplicationBuilder`, que permite configurar aspectos de la aplicación de forma fluida antes de construir la instancia de `Application`.

El flujo consiste en llamar a `Application::builder()` y encadenar métodos:

```rust
let app = Application::builder()?
    .with_module::<SomeModule>()
    .build()?;
```

Internamente, el método `builder()`:

- Inicializa el estado compartido de la aplicación.
- Carga la configuración desde el fichero TOML.

<ApiSection title="API Reference: Métodos y atributos de la estructura 'ApplicationBuilder'">

#### Acceso a la configuración de la aplicación

```rust
pub config: Config
```

Atributo público que permite acceder a la configuración de la aplicación cargada desde el fichero de configuración. Para más detalles, revisa la sección de [Configuración](./configuration).

#### Registro de módulos

Registra un módulo que implementa el trait `Module`. Los módulos agrupan controladores, componentes y proveedores relacionados. [Ver más](./modules)

```rust
pub fn with_module<M: Module>(self) -> Self
```

**Parámetros**

- `M`: un tipo que implementa el trait `Module`.

---

#### Registro de plugins

Registra un plugin que implementa el trait `Plugin`. Un plugin agrupa los proveedores y componentes de una integración reutilizable. [Ver más](./plugins)

```rust
pub fn with_plugin<P: Plugin>(self) -> Self
```

**Parámetros**

- `P`: un tipo que implementa el trait `Plugin`.

---

#### Construir desde una ruta de configuración personalizada

Carga la configuración de la aplicación desde un fichero `.toml` ubicado en una ruta personalizada.

```rust
pub fn from_config_path<P: AsRef<Path>>(path: P)
    -> Result<ApplicationBuilder, Error>
```

---

#### Construir desde una instancia de la estructura 'Config'

Carga la configuración de la aplicación a partir de una instancia de `Config` creada manualmente.

```rust
pub fn from_config(config: Config) -> Result<ApplicationBuilder, Error>
```

---

#### Construir la aplicación

Finaliza la construcción del `ApplicationBuilder` y retorna una instancia de `Application` lista para ejecutarse.

```rust
pub fn build(mut self) -> Result<Application, Error>
```

</ApiSection>

## Instancia de la Aplicación

Al construir una instancia de `Application`, con el método `build()`, puedes ejecutarla con el método `run()`:

```rust
#[sword::main]
async fn main() -> Result<(), Error> {
    let app = Application::builder()?
        .with_module::<SomeModule>()
        .build()?;

    app.run().await
}
```

<ApiSection title="API Reference: Métodos y atributos de la estructura 'Application'">

#### Iniciar la aplicación

Inicia el núcleo del tipo de aplicación seleccionado y comienza a escuchar solicitudes.

```rust
pub async fn run(self) -> Result<(), Error>
```

El método `run` inicializa la ejecución de la aplicación y los engines asociados.
La ejecución de cada engine depende del tipo de aplicación (Web, Socket.IO,
Events, gRPC). Si ocurre un error durante la ejecución, se devuelve un `Result`
con el error correspondiente.

Si un engine falla, la aplicación y todos los engines asociados se detienen.

La aplicación también se detiene cuando recibe una señal de terminación:

- **SIGINT**: se genera al presionar Ctrl+C en la terminal. El proceso sale con código `0`.

- **SIGTERM**: normalmente la envían Docker, systemd o Kubernetes. El proceso sale con código `0`.

---

#### Acceso al router interno

Disponible para aplicaciones Web y Socket.IO, devuelve el router interno con el estado de la aplicación adjunto.

```rust
pub fn router(&self) -> axum::Router
```

Sirve para incrustar la aplicación en otro servidor o para construir un servidor de pruebas.

**Ejemplo**

```rust
let app = Application::builder()?
    .with_module::<SomeModule>()
    .build()?;

let router = app.router();
```

---

#### Añadir capas al router

Recibe el router antes de que se le adjunte el estado y devuelve el router modificado. Sirve para añadir layers de Tower, servicios o fallbacks.

```rust
pub fn with_router<F>(mut self, f: F) -> Self
where
    F: FnOnce(axum::Router<State>) -> axum::Router<State>
```

**Ejemplo**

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

Estas capas envuelven todo lo que aplica el framework, así que se ejecutan primero en la request y últimas en la respuesta. [Ver más](/es/dev/practical-guides/web/layers)

</ApiSection>

## La función 'main'

En Rust, la ejecución de un programa comienza en la función `main`. En frameworks asíncronos, esa función debe marcarse con un atributo especial.

Sword provee la macro `#[sword::main]`, que inicializa el runtime interno de la aplicación con `tokio` y ejecuta la función `main` de manera asíncrona:

```rust
use sword::prelude::*;

#[sword::main]
async fn main() -> Result<(), Error> {
    let app = Application::builder()?
        .with_module::<SomeModule>()
        .build()?;

    app.run().await
}
```

Además, al usar este enfoque no necesitas agregar `tokio` como dependencia en tu proyecto, salvo que lo necesites explícitamente para otras funcionalidades.
