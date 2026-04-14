# Contributing to HorizonQL

Thanks for helping build HorizonQL. This repo is a starter for a Go-based GraphQL wrapper over Stellar Horizon, so the most useful contributions are the ones that keep resolver behavior, batching, and test coverage tight.

## Setup

1. Install dependencies with `npm install`.
2. Run the app locally with `npm run dev`.
3. Before opening a pull request, run `npm run lint`, `npm run typecheck`, and `npm run build`.
4. If your change touches future Go service code, include the equivalent Go test command in your PR notes.

## Coding Expectations

- Keep changes scoped to a single issue whenever possible.
- Match the existing TypeScript and React style in the scaffolded UI.
- Prefer small, reviewable commits over broad refactors.
- Document any resolver, cache, or rate-limit assumptions in the PR description.
- Add or update tests for behavior changes, especially around Horizon API calls and query batching.

## Testing Expectations

- UI or shell changes should pass `npm run lint`, `npm run typecheck`, and `npm run build`.
- Resolver and integration work should include coverage for success cases and Horizon error paths.
- Caching changes should explain invalidation behavior and how to reproduce the observed result.
- Rate-limit fixes should include a before/after example or a regression test.

## Scoped Issue Categories

Use the Wave strategy to keep issues focused:

- Resolver implementation
- Cache optimization
- Rate-limit bug fix
- API integration test
- Documentation or maintenance

If an issue spans more than one category, split it before coding so the review surface stays manageable.

## Pull Requests

Include a short summary, the issue number, testing evidence, and any follow-up work that should be tracked separately. If the change affects the future GraphQL service design, call that out explicitly so the roadmap stays aligned.
