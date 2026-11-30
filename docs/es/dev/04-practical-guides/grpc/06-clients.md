---
title: "Clientes"
description: "Consumir servicios gRPC remotos desde una aplicación Sword como dependencias inyectables."
outline: [2, 3]
---

# Clientes gRPC

Sword permite consumir un servicio gRPC remoto como una dependencia inyectable, con el mismo mecanismo que usa para el resto de sus proveedores.

## Configuración

Cada cliente se declara en una sección `[grpc.clients.<nombre>]`:

| Key       | Tipo            | Default | Descripción                    |
| --------- | --------------- | ------- | ------------------------------ |
| `url`     | `String`        | —       | Dirección del servicio remoto  |
| `connect` | `eager \| lazy` | `lazy`  | Política de conexión del canal |
| `timeout` | `TimeConfig`    | `5s`    | Tiempo máximo por solicitud    |

```toml
[grpc.clients.users]
url = "http://users-service:50051"
connect = "lazy"
timeout = "5s"
```

<ApiSection title="API Reference: Configuración de clientes" :collapsed="false">

#### El método 'client'

```rust
pub fn client(&self, name: &str) -> Option<&GrpcClientConfig>
```

**Retorna**

- La configuración del cliente, o `None` si la sección `[grpc.clients.<name>]` no está declarada.

**Cuándo usarlo**

- Cuando la ausencia del cliente sea un caso previsto y quieras tratarlo sin abortar.

---

#### El método 'expect_client'

```rust
pub fn expect_client(&self, name: &str) -> &GrpcClientConfig
```

**Retorna**

- La configuración del cliente.

**Cuándo usarlo**

- Cuando el cliente sea obligatorio: lanza un `panic!` si la sección `[grpc.clients.<name>]` no está declarada.

</ApiSection>

## Registro en un módulo

El canal se construye con `Channel::from_config` y se registra como proveedor:

```rust
use sword::grpc::*;
use sword::prelude::*;

use crate::users::proto::*;

pub struct UsersModule;

impl Module for UsersModule {
    async fn register_providers(config: &Config, providers: &ProviderRegistry) {
        let grpc = config.get_or_default::<GrpcApplicationConfig>();
        let channel = Channel::from_config(grpc.expect_client("users"))
            .await
            .expect("valid gRPC client channel");

        providers.register(UserGrpcServiceClient::new(channel));
    }
}
```

## Uso desde un componente

El cliente llega por inyección a cualquier componente:

```rust
use std::sync::Arc;

use sword::grpc::*;

use crate::users::proto::*;

#[injectable]
pub struct UsersService {
    client: Arc<UserGrpcServiceClient<Channel>>,
}

impl UsersService {
    pub async fn list(&self) -> Result<Vec<UserItem>, Status> {
        let mut client = self.client.as_ref().clone();

        let response = client.list_users(Request::new(ListUsersRequest {})).await?;
        let users = response.into_inner().users;

        Ok(users)
    }
}
```

## Políticas de conexión

- `lazy`: conecta en el primer uso y reintenta si el servicio no está disponible. Es el valor por defecto.
- `eager`: conecta al arrancar la aplicación y falla temprano si el servicio está caído.
