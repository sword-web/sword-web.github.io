---
title: "Introducción"
description: "Aprende cómo Sword estructura aplicaciones del lado del servidor: web, Socket.IO, gRPC, eventos y jobs, con inyección de dependencias, interceptores y layers reutilizables."

keywords:
  [
    "sword framework",
    "framework rust servidor",
    "grpc",
    "socket.io",
    "eventos",
    "jobs",
    "inyección de dependencias",
    "axum",
    "tokio",
  ]
---

# Introducción

Sword es un framework estructurado y opinionado que permite construir aplicaciones del lado del servidor mediante diferentes transportes o protocolos. La idea es brindar una base de abstracción común para aplicaciones, es decir, proveer un sistema agnostico al transporte para construir aplicaciones escalables y bajo patrones de desarrollo unificados.

### Motivación

Crear aplicaciones web escalables requiere organizar el código en capas bien definidas y mantener una separación clara de responsabilidades.

Axum, el framework web del equipo de `tokio`, ofrece un conjunto amplio de funcionalidades para desarrollar aplicaciones web, sin embargo, a medida que un proyecto crece, el código puede volverse complejo de mantener, y se vuelve habitual agregar elementos para extender o simplificar las funcionalidades de `axum`, lo que puede acabar en una base de código difícil de sostener. Este problema aplica para aplicaciones gRPC y otros transportes.

Por esto, Sword toma como base librerías del ecosistema de `tokio` para construir una estructura de desarrollo más organizada y modular, con el objetivo de facilitar la escalabilidad y mantenibilidad de tus aplicaciones del lado del servidor.

### Alternativas

Sword no es la única opción existente en este ámbito, por esto se incluye una tabla de comparación entre alternativas similares.  
Ver la [tabla de comparación](./comparison)
