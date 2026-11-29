---
title: "Plugins"
description: "Integraciones reutilizables que se registran con el trait Plugin."
outline: [2, 3]
---

# Plugins

Un plugin agrupa una integración reutilizable en un crate. Una base de datos, una caché o un cliente de un servicio externo pueden distribuirse como plugin. El trait `Plugin` permite declarar los proveedores y componentes de la integración.

## Plugin y módulo

Un plugin y un módulo registran las mismas piezas en el mismo contenedor, pero cumplen roles distintos.

- Un módulo pertenece a la aplicación y puede registrar controladores, componentes y proveedores.
- Un plugin se distribuye como crate reutilizable y no registra controladores.

Ambos comparten el contenedor. Un componente puede inyectar un proveedor de un plugin sin distinción.

<ApiSection title="API Reference: trait 'Plugin'" :collapsed="false">

#### Nombre del plugin

Identifica el plugin en los logs de arranque.

```rust
fn name() -> &'static str;
```

**Ejemplo**

```rust
fn name() -> &'static str {
    "database"
}
```

---

#### Registro de componentes

Registra estructuras inyectables que el contenedor construye automáticamente. [Ver más](./dependency-injection.md)

```rust
fn register_components(components: &ComponentRegistry)
```

**Parámetros**

- `components`: registro donde se declaran los componentes del plugin.

**Ejemplo**

```rust
fn register_components(components: &ComponentRegistry) {
    components.register::<DatabaseHealth>();
}
```

---

#### Registro de proveedores

Registra estructuras inyectables con construcción manual, normalmente conexiones o clientes externos. Es asíncrono porque suele abrir conexiones. [Ver más](./dependency-injection.md)

```rust
async fn register_providers(config: &Config, providers: &ProviderRegistry)
```

**Parámetros**

- `config`: la configuración cargada, para obtener la configuración del plugin.
- `providers`: registro donde se declaran los proveedores del plugin.

**Ejemplo**

```rust
async fn register_providers(config: &Config, providers: &ProviderRegistry) {
    let config = config.get_or_default::<DatabaseConfig>();

    providers.register(
        Database::connect(&config)
            .await
            .expect("database plugin: failed to connect"),
    );
}
```

</ApiSection>

## Registrar un plugin

Los plugins se registran con `with_plugin` del `ApplicationBuilder`, en el mismo encadenado que los módulos.

```rust
use database_plugin::DatabasePlugin;
use sword::prelude::*;

#[sword::main]
async fn main() -> Result<(), Error> {
    let app = Application::builder()?
        .with_plugin::<DatabasePlugin>()
        .with_module::<UsersModule>()
        .build()?;

    app.run().await
}
```

## Configuración del plugin

En la mayoría de casos un plugin requerirá de configuración y para esto es posible declararla desde el archivo de configuración TOML de la aplicación.

```rust
#[config(key = "database")]
#[derive(Debug, Clone, Deserialize)]
pub struct DatabaseConfig {
    pub url: String,
    pub max_connections: u32,
}
```

Luego dentro de la implementación de `Plugin`:

```rust
async fn register_providers(config: &Config, providers: &ProviderRegistry) {
    let config = config.expect::<DatabaseConfig>();

    providers.register(Database::connect(&config).await);
}
```

En este caso se utiliza `expect` porque la configuración del plugin se espera obligatoriamente. [Ver más en la sección de 'Configuración'](./configuration.md#configuracion-opcional)

## Distribución

Es recomendable distribuir plugins de la forma _'one plugin per crate'_, es decir crear y publicar plugins con una funcionalidad puntual como un crate singular.

Para ver implementaciones de referencia consulta el ejemplo [`plugins`](https://github.com/sword-web/sword/tree/main/examples/plugins) del repositorio.
