---
title: "Sword CLI"
description: "Crea proyectos de Sword y genera módulos, controladores, proveedores y componentes desde la terminal."
outline: [2, 3]

keywords: ["sword-cli", "cli", "sword", "scaffolding", "generación de código", "rust"]
---

# Sword CLI

El CLI de Sword crea proyectos y genera código dentro de ellos. Prepara la estructura del proyecto, las capas del módulo, controladores para cada transporte, proveedores y componentes.

## Instalación

El CLI aún no está publicado en crates.io. Instálalo desde el repositorio:

```bash
cargo install --git https://github.com/sword-web/sword sword-cli
```

El binario se instala bajo el nombre `sword`.

## Flujo básico

Crea un proyecto web, entra en el directorio y ejecútalo:

```bash
sword new my-app
cd my-app
cargo run
```

El comando pregunta el tipo de aplicación y la estructura. Para añadir un módulo completo luego de crear una aplicación:

```bash
sword generate module users
```

El generador de módulos pregunta el tipo de controlador y, para gRPC, la ruta del proto.

## Crear un proyecto

El comando new recibe el directorio que quieres crear. La sintaxis es:

```text
sword new <name> [options]
```

Los tipos de aplicación son web, socketio, grpc, events y jobs. Un proyecto puede empezar con una estructura plana o con un módulo completo. La estructura plana sitúa un controlador en el punto de entrada. La estructura con módulo crea un directorio con los archivos del módulo y lo registra.

```bash
sword new my-app --kind grpc
sword new my-app --module users
sword new my-app --module users --controller grpc
```

### Opciones

| Opción                | Descripción                                                           |
| --------------------- | --------------------------------------------------------------------- |
| `--kind <kind>`       | Tipo de aplicación: web, socketio, grpc, events o jobs.               |
| `--flat`              | Empezar con un controlador único en el punto de entrada.              |
| `--module <name>`     | Empezar con un módulo completo en el directorio de código.            |
| `--controller <kind>` | Tipo de controlador del módulo inicial. Requiere la opción de módulo. |
| `--no-git`            | No inicializar un repositorio git.                                    |
| `--yes`               | Aceptar los valores por defecto y saltar las preguntas.               |

## Generar código

El comando generate añade código a un proyecto existente:

```text
sword generate module <name> [options]
sword generate controller <module> <name> [options]
sword generate provider <module> <name>
sword generate component <module> <name>
```

El generador de módulos crea la entidad, el repositorio, el servicio y el controlador, además del error del módulo en proyectos web, Socket.IO y gRPC. Registra el módulo en el punto de entrada.

El generador de controladores añade un controlador a un módulo existente y lo registra. Admite los cinco tipos de controlador.

El generador de proveedores añade un proveedor con su configuración. Los proveedores viven en el módulo shared, así que el caso habitual es añadirlos ahí.

El generador de componentes añade un componente inyectable.

### Opciones del módulo

| Opción                | Descripción                                             |
| --------------------- | ------------------------------------------------------- |
| `--controller <kind>` | Tipo de controlador del módulo.                         |
| `--proto <path>`      | Ruta del proto para un controlador gRPC.                |
| `--yes`               | Aceptar los valores por defecto y saltar las preguntas. |

### Opciones del controlador

| Opción           | Descripción                                             |
| ---------------- | ------------------------------------------------------- |
| `--kind <kind>`  | Tipo de controlador.                                    |
| `--proto <path>` | Ruta del proto para un controlador gRPC.                |
| `--yes`          | Aceptar los valores por defecto y saltar las preguntas. |

## Controladores gRPC

Un controlador gRPC crea un servicio proto con métodos CRUD. El comando escribe el archivo proto, añade el controlador que implementa el servicio y actualiza el script de compilación para compilar todos los protos del directorio de protos. Si el proyecto ya tiene un script de compilación que solo compila el proto de ejemplo, el comando lo sustituye por la versión que recorre el directorio.

```bash
sword generate controller users admin --kind grpc --proto config/proto/admin.proto
```
