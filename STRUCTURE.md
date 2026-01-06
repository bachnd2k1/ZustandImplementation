# Zustand + React Query Project Structure

This document describes the template structure for integrating Zustand (state management) with React Query (data fetching) in a React Native project.

## 📁 Folder Structure

```
src/
├── config/              # Configuration files
│   └── queryClient.ts   # React Query client configuration
├── types/               # TypeScript type definitions
│   └── index.ts         # Shared types and interfaces
├── services/            # API service layer
│   ├── api.ts          # Base API service class
│   ├── userService.ts  # User-specific API calls
│   └── index.ts        # Service exports
├── stores/              # Zustand stores (feature-based)
│   ├── userStore.ts    # User state management
│   ├── authStore.ts    # Authentication state
│   └── index.ts        # Store exports
├── queries/             # React Query hooks
│   ├── userQueries.ts  # User-related queries and mutations
│   └── index.ts        # Query exports
├── hooks/               # Custom hooks combining Zustand + React Query
│   └── useUserWithStore.ts
├── components/          # React components
│   ├── UserList.tsx    # Example: User list component
│   └── UserForm.tsx    # Example: User form component
└── providers/           # React context providers
    └── QueryProvider.tsx # React Query provider wrapper
```

## 🎯 Architecture Overview

### **Zustand Stores** (Client-side state)
- Use for **UI state**, **local state**, and **derived state**
- Examples: selected items, form state, UI preferences, authentication tokens
- Stores are feature-based (e.g., `userStore`, `authStore`)

### **React Query** (Server state)
- Use for **server data**, **caching**, and **synchronization**
- Handles: fetching, caching, background updates, refetching
- Examples: user lists, API responses, paginated data

### **Integration Pattern**
- React Query handles server state
- Zustand handles client/UI state
- Custom hooks can combine both when needed

## 📝 Usage Examples

### Using React Query for Data Fetching

```typescript
import { useUsers, useCreateUser } from '../queries/userQueries';

function MyComponent() {
  const { data: users, isLoading } = useUsers();
  const createUser = useCreateUser();

  const handleCreate = () => {
    createUser.mutate({ name: 'John', email: 'john@example.com' });
  };

  // ...
}
```

### Using Zustand for UI State

```typescript
import { useUserStore } from '../stores/userStore';

function MyComponent() {
  const { selectedUser, setSelectedUser } = useUserStore();

  const handleSelect = (user) => {
    setSelectedUser(user);
  };

  // ...
}
```

### Combining Both (Custom Hook)

```typescript
import { useUserWithStore } from '../hooks/useUserWithStore';

function MyComponent() {
  const { user, isLoading, setSelectedUser } = useUserWithStore('user-id');
  // Combines React Query data with Zustand state
}
```

## 🔧 Key Files Explained

### `config/queryClient.ts`
- Configures React Query with default options
- Sets retry policies, stale times, and cache times

### `services/api.ts`
- Base API service class
- Handles HTTP requests, error handling, and headers
- Can be extended for authentication, interceptors, etc.

### `stores/*.ts`
- Feature-based Zustand stores
- Each store manages related state and actions
- Follows the pattern: state + actions in one store

### `queries/*.ts`
- React Query hooks for data fetching
- Uses query keys for cache management
- Includes mutations with automatic cache invalidation

### `hooks/*.ts`
- Custom hooks that combine Zustand and React Query
- Useful when you need both server and client state together

## 🚀 Getting Started

1. **Install dependencies:**
   ```bash
   npm install zustand @tanstack/react-query
   ```

2. **Wrap your app with QueryProvider:**
   ```typescript
   import { QueryProvider } from './src/providers/QueryProvider';
   
   <QueryProvider>
     <App />
   </QueryProvider>
   ```

3. **Create stores for UI state:**
   ```typescript
   // src/stores/myStore.ts
   import { create } from 'zustand';
   
   export const useMyStore = create((set) => ({
     value: null,
     setValue: (value) => set({ value }),
   }));
   ```

4. **Create queries for server state:**
   ```typescript
   // src/queries/myQueries.ts
   import { useQuery } from '@tanstack/react-query';
   import { myService } from '../services/myService';
   
   export const useMyData = () => {
     return useQuery({
       queryKey: ['myData'],
       queryFn: myService.getData,
     });
   };
   ```

## 📚 Best Practices

1. **Separation of Concerns:**
   - Server state → React Query
   - UI/Client state → Zustand

2. **Query Keys:**
   - Use consistent query key factories
   - See `src/utils/queryKeys.ts` for pattern

3. **Store Organization:**
   - One store per feature/domain
   - Keep stores small and focused

4. **Error Handling:**
   - Handle errors in React Query hooks
   - Use try/catch in Zustand actions for async operations

5. **Type Safety:**
   - Define types in `src/types/`
   - Use TypeScript throughout

## 🔄 Data Flow

```
Component
  ↓
React Query Hook (useUsers)
  ↓
Service Layer (userService)
  ↓
API Service (apiService)
  ↓
Backend API

Component
  ↓
Zustand Store (useUserStore)
  ↓
Local State (selectedUser)
```

## 📦 Adding New Features

1. **Add types** → `src/types/index.ts`
2. **Add service** → `src/services/myService.ts`
3. **Add store** (if needed) → `src/stores/myStore.ts`
4. **Add queries** → `src/queries/myQueries.ts`
5. **Add components** → `src/components/MyComponent.tsx`

## 🎨 Example: Complete Feature

See `src/components/UserList.tsx` and `src/components/UserForm.tsx` for complete examples of:
- Fetching data with React Query
- Managing UI state with Zustand
- Combining both in components
- Handling mutations and cache invalidation

