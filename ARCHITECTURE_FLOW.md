# Architecture Flow: Zustand + React Query Integration

## 📊 Complete Data Flow Diagram

```
┌─────────────────────────────────────────────────────────────────────────┐
│                         REACT NATIVE COMPONENT                          │
│                                                                         │
│  ┌─────────────────────────────────────────────────────────────────┐  │
│  │  Component (e.g., UserList, UserForm)                           │  │
│  │                                                                  │  │
│  │  ┌──────────────────────┐      ┌──────────────────────┐         │  │
│  │  │  React Query Hooks  │      │   Zustand Stores     │         │  │
│  │  │  (Server State)     │      │   (UI State)         │         │  │
│  │  └──────────────────────┘      └──────────────────────┘         │  │
│  │           │                              │                       │  │
│  │           │                              │                       │  │
│  │           ▼                              ▼                       │  │
│  │  ┌──────────────────────┐      ┌──────────────────────┐         │  │
│  │  │  useUsers()          │      │  useUserStore()      │         │  │
│  │  │  useCreateUser()     │      │  useAuthStore()      │         │  │
│  │  │  useUpdateUser()     │      │                      │         │  │
│  │  │  useDeleteUser()     │      │  - selectedUser      │         │  │
│  │  │                      │      │  - isAuthenticated   │         │  │
│  │  │  Returns:            │      │  - token             │         │  │
│  │  │  - data              │      │                      │         │  │
│  │  │  - isLoading         │      │  Actions:            │         │  │
│  │  │  - error             │      │  - setSelectedUser() │         │  │
│  │  │  - refetch           │      │  - logout()          │         │  │
│  │  └──────────────────────┘      └──────────────────────┘         │  │
│  └─────────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────────┘
                              │                    │
                              │                    │
                    ┌─────────▼─────────┐  ┌──────▼──────┐
                    │                   │  │             │
                    │  React Query      │  │  Zustand    │
                    │  (QueryClient)    │  │  (Stores)   │
                    │                   │  │             │
                    │  - Cache          │  │  - State    │
                    │  - Refetch        │  │  - Actions  │
                    │  - Invalidation   │  │  - Updates  │
                    │  - Background     │  │             │
                    │    Updates        │  │             │
                    └─────────┬─────────┘  └─────────────┘
                              │
                              │
                    ┌─────────▼─────────┐
                    │                   │
                    │  Query Hooks      │
                    │  (userQueries.ts) │
                    │                   │
                    │  - useUsers()     │
                    │  - useCreateUser()│
                    │  - useUpdateUser()│
                    └─────────┬─────────┘
                              │
                              │
                    ┌─────────▼─────────┐
                    │                   │
                    │  Service Layer    │
                    │  (userService.ts) │
                    │                   │
                    │  - getUsers()     │
                    │  - createUser()   │
                    │  - updateUser()   │
                    └─────────┬─────────┘
                              │
                              │
                    ┌─────────▼─────────┐
                    │                   │
                    │  API Service      │
                    │  (api.ts)        │
                    │                   │
                    │  - GET            │
                    │  - POST           │
                    │  - PUT            │
                    │  - DELETE         │
                    └─────────┬─────────┘
                              │
                              │ HTTP Requests
                              │
                    ┌─────────▼─────────┐
                    │                   │
                    │  Backend API      │
                    │  (Server)         │
                    │                   │
                    └───────────────────┘
```

## 🔄 Detailed Interaction Flow

### 1️⃣ **Reading Server Data (React Query)**

```
Component
  │
  ├─► useUsers() hook
  │     │
  │     ├─► Check Cache (QueryClient)
  │     │     │
  │     │     ├─► Cache Hit? ──► Return cached data
  │     │     │
  │     │     └─► Cache Miss? ──► Fetch from API
  │     │                           │
  │     │                           ├─► userService.getUsers()
  │     │                           │     │
  │     │                           │     └─► apiService.get('/users')
  │     │                           │           │
  │     │                           │           └─► Backend API
  │     │                           │
  │     │                           └─► Update Cache
  │     │
  │     └─► Return: { data, isLoading, error, refetch }
  │
  └─► Component renders with data
```

### 2️⃣ **Updating Server Data (React Query Mutation)**

```
Component
  │
  ├─► useCreateUser() hook
  │     │
  │     ├─► createUserMutation.mutate(userData)
  │     │     │
  │     │     ├─► userService.createUser(userData)
  │     │     │     │
  │     │     │     └─► apiService.post('/users', userData)
  │     │     │           │
  │     │     │           └─► Backend API
  │     │     │
  │     │     └─► onSuccess callback
  │     │           │
  │     │           └─► Invalidate cache
  │     │                 │
  │     │                 └─► Auto-refetch related queries
  │     │
  │     └─► Component updates automatically
  │
  └─► UI reflects changes
```

### 3️⃣ **Managing UI State (Zustand)**

```
Component
  │
  ├─► useUserStore() hook
  │     │
  │     ├─► Read State
  │     │     │
  │     │     └─► selectedUser, isAuthenticated, etc.
  │     │
  │     ├─► Update State
  │     │     │
  │     │     ├─► setSelectedUser(user)
  │     │     │     │
  │     │     │     └─► Update Zustand store
  │     │     │           │
  │     │     │           └─► Trigger re-render
  │     │     │
  │     │     └─► Component updates immediately
  │     │
  │     └─► No API calls, pure local state
  │
  └─► UI reflects local state changes
```

### 4️⃣ **Combined Flow (Both Together)**

```
Component (UserList)
  │
  ├─► React Query: Fetch users list
  │     │
  │     └─► useUsers() ──► Returns: users[]
  │
  ├─► User clicks on a user item
  │     │
  │     └─► Zustand: Store selected user
  │           │
  │           └─► setSelectedUser(user) ──► Updates UI state
  │
  ├─► Component (UserForm) reads selected user
  │     │
  │     └─► useUserStore() ──► selectedUser
  │
  ├─► User edits and saves
  │     │
  │     └─► React Query: Update server
  │           │
  │           └─► useUpdateUser() ──► Updates backend
  │                 │
  │                 └─► onSuccess: Invalidate cache
  │                       │
  │                       └─► Auto-refetch users list
  │                             │
  │                             └─► Zustand: Clear selection
  │                                   │
  │                                   └─► clearSelectedUser()
  │
  └─► UI updates automatically
```

## 📋 Component Interaction Examples

### Example 1: UserList Component

```typescript
┌─────────────────────────────────────────────────────────┐
│  UserList Component                                     │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  1. Mount Component                                     │
│     │                                                   │
│     ├─► useUsers() [React Query]                       │
│     │   │                                               │
│     │   ├─► Check cache                                │
│     │   ├─► Fetch from API if needed                  │
│     │   └─► Return: { data, isLoading, error }        │
│     │                                                   │
│  2. Render List                                         │
│     │                                                   │
│     ├─► Map over users data                            │
│     │                                                   │
│  3. User Interaction                                    │
│     │                                                   │
│     ├─► Click "Select" button                          │
│     │   │                                               │
│     │   └─► useUserStore().setSelectedUser() [Zustand]│
│     │       │                                           │
│     │       └─► Update local state                     │
│     │                                                   │
│     ├─► Click "Delete" button                          │
│     │   │                                               │
│     │   └─► useDeleteUser().mutate() [React Query]    │
│     │       │                                           │
│     │       ├─► Call API                               │
│     │       ├─► onSuccess: Invalidate cache            │
│     │       └─► Auto-refetch users list                │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### Example 2: UserForm Component

```typescript
┌─────────────────────────────────────────────────────────┐
│  UserForm Component                                     │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  1. Read Selected User                                  │
│     │                                                   │
│     └─► useUserStore().selectedUser [Zustand]          │
│         │                                               │
│         └─► Pre-fill form if editing                   │
│                                                         │
│  2. User Fills Form                                     │
│     │                                                   │
│     └─► Local component state (useState)               │
│                                                         │
│  3. User Submits                                        │
│     │                                                   │
│     ├─► If editing:                                     │
│     │   │                                               │
│     │   └─► useUpdateUser().mutate() [React Query]    │
│     │       │                                           │
│     │       ├─► Update backend                         │
│     │       ├─► Invalidate cache                        │
│     │       └─► clearSelectedUser() [Zustand]          │
│     │                                                   │
│     └─► If creating:                                    │
│         │                                               │
│         └─► useCreateUser().mutate() [React Query]    │
│             │                                           │
│             ├─► Create in backend                       │
│             └─► Invalidate cache                        │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

## 🎯 Decision Tree: When to Use What?

```
                    ┌─────────────────┐
                    │  Need State?    │
                    └────────┬────────┘
                             │
                ┌────────────┴────────────┐
                │                         │
        ┌───────▼────────┐      ┌────────▼────────┐
        │  Server Data?  │      │  UI/Client Data? │
        └───────┬────────┘      └────────┬────────┘
                │                         │
                │                         │
    ┌───────────▼───────────┐   ┌────────▼──────────┐
    │                       │   │                    │
    │   React Query        │   │   Zustand          │
    │                       │   │                    │
    │   ✓ API calls        │   │   ✓ Selected items │
    │   ✓ Caching          │   │   ✓ Form state     │
    │   ✓ Refetching       │   │   ✓ UI preferences │
    │   ✓ Background sync  │   │   ✓ Auth tokens    │
    │   ✓ Optimistic       │   │   ✓ Modal state    │
    │     updates          │   │   ✓ Theme           │
    │                       │   │                    │
    └───────────────────────┘   └────────────────────┘
```

## 🔗 Integration Points

### Point 1: Component → React Query
```typescript
// Component uses React Query hook
const { data, isLoading } = useUsers();

// React Query manages:
// - Fetching
// - Caching
// - Refetching
// - Error handling
```

### Point 2: Component → Zustand
```typescript
// Component uses Zustand store
const { selectedUser, setSelectedUser } = useUserStore();

// Zustand manages:
// - Local state
// - Immediate updates
// - No API calls
```

### Point 3: React Query → Zustand (via Component)
```typescript
// Component bridges both
const { data: users } = useUsers(); // React Query
const { setSelectedUser } = useUserStore(); // Zustand

// When user clicks:
setSelectedUser(user); // Store in Zustand
```

### Point 4: Mutation → Cache Invalidation
```typescript
// Mutation updates server AND cache
const updateUser = useUpdateUser();

updateUser.mutate(data, {
  onSuccess: () => {
    // React Query automatically:
    // 1. Invalidates cache
    // 2. Refetches related queries
    // 3. Updates all components using that data
  }
});
```

## 📊 State Management Comparison

| Aspect | React Query | Zustand |
|--------|------------|---------|
| **Purpose** | Server state | UI/Client state |
| **Data Source** | API/Backend | Local/Component |
| **Caching** | ✅ Automatic | ❌ No caching |
| **Refetching** | ✅ Automatic | ❌ Manual |
| **Updates** | Async (API calls) | Sync (immediate) |
| **Persistence** | Memory cache | Memory (can add persistence) |
| **Use Cases** | User lists, API data | Selected items, form state, UI flags |

## 🚀 Complete Example Flow

```
┌──────────────────────────────────────────────────────────────┐
│  App Starts                                                  │
└───────────────────────┬──────────────────────────────────────┘
                        │
                        ▼
┌──────────────────────────────────────────────────────────────┐
│  QueryProvider wraps App                                      │
│  └─► Provides QueryClient to all components                 │
└───────────────────────┬──────────────────────────────────────┘
                        │
                        ▼
┌──────────────────────────────────────────────────────────────┐
│  UserList Component Mounts                                    │
│  ├─► useUsers() [React Query]                                │
│  │   └─► Fetches users from API                              │
│  │       └─► Caches result in QueryClient                    │
│  └─► Renders list of users                                   │
└───────────────────────┬──────────────────────────────────────┘
                        │
                        ▼
┌──────────────────────────────────────────────────────────────┐
│  User Clicks "Select" on a User                               │
│  ├─► setSelectedUser(user) [Zustand]                         │
│  │   └─► Updates userStore.selectedUser                      │
│  └─► UserForm component receives selectedUser                │
└───────────────────────┬──────────────────────────────────────┘
                        │
                        ▼
┌──────────────────────────────────────────────────────────────┐
│  User Edits and Saves                                         │
│  ├─► useUpdateUser().mutate() [React Query]                  │
│  │   ├─► Calls API to update user                            │
│  │   ├─► onSuccess: Invalidates 'users' cache                │
│  │   └─► Auto-refetches users list                           │
│  └─► clearSelectedUser() [Zustand]                            │
│      └─► Clears local selection                               │
└───────────────────────┬──────────────────────────────────────┘
                        │
                        ▼
┌──────────────────────────────────────────────────────────────┐
│  UI Updates Automatically                                     │
│  ├─► UserList shows updated data (React Query)                │
│  └─► UserForm clears selection (Zustand)                     │
└──────────────────────────────────────────────────────────────┘
```

## 💡 Key Takeaways

1. **React Query** = Server state management (data from API)
2. **Zustand** = UI state management (local component state)
3. **Components** = Bridge between both, orchestrating interactions
4. **Separation** = Clear boundaries prevent confusion
5. **Integration** = They work together seamlessly when needed








