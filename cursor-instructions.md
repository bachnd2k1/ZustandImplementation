# AI Guidelines for React Native + Zustand

## Purpose

Guide AI assistants (Copilot, ChatGPT, etc.) to generate clean, maintainable, and idiomatic React Native code using Zustand for state management.

---

## General Rules

### Keep it simple

- Functions ≤ 40 lines.
- One function = one responsibility.
- Return early instead of deep nesting.
- Avoid over-engineering.

### Error handling

- Always wrap async calls with `try/catch`.
- Return errors or state consistently.
- Optionally log context for debugging.

### Imports

- Prefer standard library (`react`, `react-native`).
- Keep third-party imports minimal.
- Zustand is allowed for state management.

### Naming

- Short, meaningful names.
- Exported identifiers must be clear.

### State Management (Zustand)

- Keep store **feature-based** (e.g., `userStore`, `authStore`).
- Attach actions and selectors **directly to the store**.
- Avoid free-floating functions outside store or components.
- Do not use `map[string, any]`; prefer structured state.

### Concurrency / Async

- Use async/await with try/catch.
- Avoid uncontrolled async operations.
- Keep side effects inside store actions or hooks.

### React Native Components

- Use hooks for logic (`useEffect`, `useCallback`).
- Keep components small and focused.
- Avoid deep nesting of JSX.
- Logic lives in hooks or store actions, not in inline JSX.

### Testing

- Use table-driven tests for actions and selectors.
- Keep tests deterministic.

---

## Do ✅

- Use small helper functions **inside store or hooks**.
- Prefer structs (objects) over dynamic maps.
- Early return instead of nested ifs.
- Keep state and logic encapsulated in store or hook.

## Don't ❌

- Don't create `utils/` folder for generic functions.
- Don't overcomplicate simple logic.
- Don't put business logic directly in components.
- Avoid unnecessary abstractions.

---

## Example Patterns

### Store

```javascript
import create from 'zustand';

export const useUserStore = create(set => ({
  users: [],
  addUser: user => set(state => ({ users: [...state.users, user] })),
  removeUser: id => set(state => ({ users: state.users.filter(u => u.id !== id) })),
}));
```
