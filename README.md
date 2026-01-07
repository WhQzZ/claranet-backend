<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="200" alt="Nest Logo" /></a>
</p>

# Claranet Backend

Backend application built with [NestJS](https://github.com/nestjs/nest).

## Prerequisites

- Node.js
- npm

## Installation

```bash
$ npm install
```

## Configuration

Create a `.env` file in the root directory (based on `.env.example` if available) with the following variables:

```env
PORT=3000

# Clovis API
CLOVIS_API_URL=https://llm-gateway.clovis-ai.fr/v1/chat/completions
CLOVIS_API_KEY=your_api_key_here
DEFAULT_TEMPERATURE=0.7
DEFAULT_MAX_TOKENS=1000
```

## Project Structure

```
src/
├── config/                 # Global configuration module
│   ├── app-config.module.ts
│   └── app-config.service.ts
├── chat/                   # Chat feature module
│   ├── dto/               # Data Transfer Objects
│   ├── views/             # Response transformation views
│   ├── chat.controller.ts # API Endpoints
│   ├── chat.module.ts
│   └── chat.service.ts    # Business logic & External API calls
├── app.module.ts          # Root application module
└── main.ts                # Application entry point
```

## Running the app

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Test

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```
