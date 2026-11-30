---
title: "Comparación con otros frameworks"
description: "Qué ofrecen Sword, Summer y Loco para web, gRPC, Socket.IO, eventos, jobs y configuración."
outline: [2, 3]
---

# Comparación con otros frameworks

Sword, Summer y Loco permiten construir aplicaciones y servicios en Rust con estructuras y alcances distintos. La tabla lista qué ofrece cada framework en su última versión publicada.

| Capacidad                      | Sword 0.7                                                     | Summer 0.7                                                    | Loco 1.3       |
| ------------------------------ | ------------------------------------------------------------- | ------------------------------------------------------------- | -------------- |
| HTTP                           | axum                                                          | axum                                                          | axum           |
| gRPC                           | tonic                                                         | tonic                                                         | —              |
| Socket.IO                      | socketioxide                                                  | socketioxide                                                  | —              |
| Eventos                        | En memoria y NATS, misma API                                  | sea-streamer                                                  | —              |
| Jobs                           | tokio-cron-scheduler                                          | apalis y tokio-cron-scheduler                                 | loco scheduler |
| Inyección de dependencias      | Proveedores y componentes                                     | Componentes                                                   | AppContext     |
| Mismo modelo entre transportes | Controladores, módulos e ID compartidos por todos los engines | Plugins con ID mientras la API de controladores es por plugin | Solo web       |
| Middleware                     | Interceptores y layers de Tower unificados                    | tower-http y plugins                                          | tower-http     |
| Configuración                  | TOML                                                          | TOML                                                          | YAML           |
| OpenAPI                        | utoipa, Swagger UI y Scalar                                   | aide                                                          | —              |
| CLI                            | En desarrollo                                                 | —                                                             | `cargo loco`   |

## Ventajas de Sword

La tabla resume funcionalidades. La diferencia con Summer es arquitectónica: en Sword toda la aplicación se apoya en tres piezas que se mantienen iguales en todos los transportes.

Un único contenedor de dependencias. Un proveedor o componente se registra una vez y cualquier controlador lo recibe inyectado, sea web, gRPC, Socket.IO o eventos. No hay constructores manuales ni estado global. Las dependencias se resuelven al arrancar y se comparten.

La misma abstracción para todos los transportes. Controladores, módulos y contenedor usan el mismo modelo. La lógica se escribe una vez y se expone por el transporte que haga falta, sin reescribir servicios. En Summer los plugins comparten el contenedor, pero la API de controladores cambia por plugin.

Composición por módulos. Cada módulo declara qué aporta: controladores, componentes y proveedores. La aplicación se construye juntándolos. Añadir una capacidad es agregar un módulo, no cablear rutas a mano.

El mismo `UserService` se inyecta en el controlador web y en el handler de eventos sin tocarlo:

```sh
src/
├── main.rs
├── shared/
│   └── database.rs
└── users/
    ├── mod.rs
    ├── entity.rs
    ├── repository.rs
    ├── service.rs
    ├── controller.rs
    └── events.rs
```

::: code-group

```rust [users/mod.rs]
// Declara los componentes y controladores del módulo

pub mod controller;
pub mod entity;
pub mod events;
pub mod repository;
pub mod service;

use sword::prelude::*;

use crate::shared::database::Database;
use crate::users::controller::WebUsersController;
use crate::users::events::UserEventsHandler;
use crate::users::repository::UserRepository;
use crate::users::service::UserService;

pub struct UsersModule;

impl Module for UsersModule {
    async fn register_providers(_config: &Config, providers: &ProviderRegistry) {
        providers.register(Database::new().await.expect("database"));
    }

    fn register_components(components: &ComponentRegistry) {
        components.register::<UserRepository>();
        components.register::<UserService>();
    }

    fn register_controllers(controllers: &ControllerRegistry) {
        controllers.register::<WebUsersController>();
        controllers.register::<UserEventsHandler>();
    }
}
```

```rust [shared/database.rs]
// Proveedor de base de datos

use std::sync::Arc;

use sqlx::SqlitePool;
use sqlx::sqlite::{SqliteConnectOptions, SqlitePoolOptions};

use sword::prelude::*;

#[injectable(provider)]
pub struct Database {
    pool: Arc<SqlitePool>,
}

impl Database {
    pub async fn new() -> sqlx::Result<Self> {
        let options = SqliteConnectOptions::new()
            .filename(":memory:")
            .create_if_missing(true);

        let pool = SqlitePoolOptions::new()
            .max_connections(1)
            .connect_with(options)
            .await?;

        sqlx::query(
            "CREATE TABLE IF NOT EXISTS users (id BLOB PRIMARY KEY, username TEXT NOT NULL)",
        )
        .execute(&pool)
        .await?;

        Ok(Self {
            pool: Arc::new(pool),
        })
    }

    pub fn get_pool(&self) -> &SqlitePool {
        &self.pool
    }
}
```

```rust [users/entity.rs]
// Entidad de dominio

use serde::Serialize;
use sqlx::FromRow;
use uuid::Uuid;

#[derive(Serialize, FromRow)]
pub struct User {
    pub id: Uuid,
    pub username: String,
}
```

```rust [users/repository.rs]
// Capa de acceso a los datos

use std::sync::Arc;

use sword::prelude::*;

use crate::shared::database::Database;
use crate::users::entity::User;

#[injectable]
pub struct UserRepository {
    db: Arc<Database>,
}

impl UserRepository {
    pub async fn find_all(&self) -> sqlx::Result<Vec<User>> {
        sqlx::query_as::<_, User>("SELECT id, username FROM users")
            .fetch_all(self.db.get_pool())
            .await
    }

    pub async fn save(&self, user: &User) -> sqlx::Result<()> {
        sqlx::query("INSERT INTO users (id, username) VALUES (?, ?)")
            .bind(user.id)
            .bind(&user.username)
            .execute(self.db.get_pool())
            .await?;

        Ok(())
    }
}
```

```rust [users/service.rs]
// Capa de lógica de negocio, independiente al transporte

use std::sync::Arc;

use sword::prelude::*;

use crate::users::entity::User;
use crate::users::events::UserCreated;
use crate::users::repository::UserRepository;

#[injectable]
pub struct UserService {
    repo: Arc<UserRepository>,
}

impl UserService {
    pub async fn list(&self) -> sqlx::Result<Vec<User>> {
        self.repo.find_all().await
    }

    pub async fn record_created(&self, event: &UserCreated) -> sqlx::Result<()> {
        let user = User {
            id: event.id,
            username: event.username.clone(),
        };

        self.repo.save(&user).await
    }
}
```

```rust [users/controller.rs]
// Expone el servicio por un controlador HTTP/Web.

use std::sync::Arc;

use sword::prelude::*;
use sword::web::*;

use crate::users::entity::User;
use crate::users::service::UserService;

#[controller(kind = Controller::Web, path = "/users")]
pub struct WebUsersController {
    service: Arc<UserService>,
}

impl WebUsersController {
    #[get("/")]
    async fn list(&self, _: Request) -> WebResult<Vec<User>> {
        let users = self.service.list().await.map_err(|error| {
            JsonResponse::InternalServerError().message(error.to_string())
        })?;

        Ok(users)
    }
}
```

```rust [users/events.rs]
// Consume el servicio desde un evento.
use std::sync::Arc;

use serde::{Deserialize, Serialize};
use uuid::Uuid;

use sword::events::*;
use sword::prelude::*;

use crate::users::service::UserService;

#[event(key = "user.created")]
#[derive(Debug, Serialize, Deserialize)]
pub struct UserCreated {
    pub id: Uuid,
    pub username: String,
}

#[controller(kind = Controller::Events, transport = EventTransport::Memory)]
pub struct UserEventsHandler {
    service: Arc<UserService>,
}

impl UserEventsHandler {
    #[subscribe(key = "user.created")]
    async fn on_created(&self, event: &UserCreated) -> EventHandlerResult<()> {
        self.service.record_created(event).await?;

        Ok(())
    }
}
```

:::

Y en el archivo main.rs:

```rust [main.rs]
mod shared;
mod users;

use sword::prelude::*;

use crate::users::UsersModule;

#[sword::main]
async fn main() -> Result<(), Error> {
    let app = Application::builder()?
        .with_module::<UsersModule>()
        .build()?;

    app.run().await
}
```
