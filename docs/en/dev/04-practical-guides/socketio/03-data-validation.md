---
title: "Data Validation"
description: "Sword allows you to validate incoming data in Socket.IO events using the validator crate, similar to how validation works in web controllers."
outline: [2, 3]
---

# Data Validation

Just like in web controllers, you can validate incoming data in Socket.IO events using the `validator` crate.

For the full reference of `try_data` and `try_data_validator`, see [Event handling and SocketContext reference](/en/dev/practical-guides/socketio/event-handling).

## Enabling the feature

To use validation in `SocketContext`, you must enable the `socketio-validator` feature.

```toml
[dependencies]
sword = { git = "https://github.com/sword-web/sword", branch = "main", features = ["socketio", "socketio-validator"] }
serde = { version = "x.y.z", features = ["derive"] }
validator = { version = "x.y.z", features = ["derive"] }
```

## Example

::: code-group

```rust [dtos.rs]
use serde::Deserialize;
use validator::Validate;

#[derive(Debug, Deserialize, Validate)]
struct IncomingDataDto {
    #[validate(length(min = 1, max = 200))]
    pub content: String,
}
```

```rust [controller.rs]
use sword::prelude::*;
use sword::socketio::*;

#[controller(kind = Controller::SocketIo, namespace = "/chat")]
pub struct ChatController;

impl ChatController {
    #[on("message")]
    async fn handle_message(&self, socket: SocketContext) {
        let Ok(data) = socket.try_data_validator::<IncomingDataDto>() else {
            eprintln!("Failed to validate message data");
            return;
        };

        socket.emit("message", &data.content).ok();
    }
}
```

:::

## Difference from the 'try_data' method

- `try_data::<T>()` only deserializes the payload.
- `try_data_validator::<T>()` deserializes and then runs `Validate`.

If validation fails, the method returns an error, and you can decide how to handle it within the handler.
