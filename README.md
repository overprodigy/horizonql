# HorizonQL

HorizonQL is a contribution-ready starter repo for a Golang-based GraphQL wrapper over the Stellar Horizon API. The project focuses on turning multiple ledger, account, transaction, and order book reads into one batched GraphQL request, while keeping the developer experience simple enough for fast iteration and testing.

This repository still includes the scaffolded React shell and sample contract tooling so the local environment remains usable while the HorizonQL service is built out.

## Overview

HorizonQL is meant to sit between client applications and Horizon:

- Accept GraphQL queries from the UI or API clients
- Resolve nested Horizon data through batched fetches instead of many round trips
- Cache hot reads where it helps query latency and rate-limit pressure
- Keep integration tests close to the wire so resolver behavior stays honest

## Architecture

The starter repo is organized around a few practical modules:

- `src/`: the current React/Vite shell used for local exploration and project messaging
- `contracts/` and `packages/`: scaffold contract examples and generated TypeScript clients that keep the demo environment functional
- `Cargo.toml`: the shared Rust workspace metadata used by the scaffolded contract examples
- Future HorizonQL service layer: GraphQL resolvers, Horizon client adapters, caching, and integration tests for the Go API

The long-term service design should keep these responsibilities separated:

1. Resolver layer for GraphQL schema execution
2. Horizon adapter for request shaping and batching
3. Cache layer for repeated ledger and account reads
4. Rate-limit protection and backoff handling
5. Integration test coverage for Horizon compatibility

## Getting Started

The starter UI can be run immediately:

```bash
npm install
npm run dev
```

Useful checks before opening a pull request:

```bash
npm run lint
npm run typecheck
npm run build
```

If you are working on the future Go service, keep the workspace-specific setup in the issue or PR description so reviewers know which layer you touched and how to reproduce it.

## Roadmap

- GraphQL resolver implementations for common Horizon query shapes
- Batched ledger and account fetches to reduce network chatter
- Cache controls for hot reads and repeat queries
- Safer handling for rate limits and transient Horizon errors
- Integration tests that validate resolver output against Horizon responses
- Documentation for running the Go service alongside the existing scaffold

## Wave Issue Strategy

Issue planning for HorizonQL should stay scoped and explicit:

- New GraphQL resolver implementations
- Caching layer optimizations
- Bug fixes related to query rate limits
- API integration testing

Use one issue per behavior change when possible. If a task spans multiple layers, split it so review and testing stay focused.

## Repository Notes

This repo is the starter foundation for `overprodigy/horizonql`. The homepage and docs are tuned for HorizonQL, but the scaffolded explorer routes remain available for local debugging and contract demos.
