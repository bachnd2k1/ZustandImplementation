# Quick Reference: Component → Zustand → React Query Flow

## 🎯 Simple Visual Flow

```
┌─────────────────────────────────────────────────────────────┐
│                    COMPONENT LAYER                          │
│  ┌──────────────┐         ┌──────────────┐                │
│  │  UserList    │         │  UserForm    │                │
│  └──────┬───────┘         └──────┬───────┘                │
└─────────┼────────────────────────┼─────────────────────────┘
          │                        │
          │                        │
    ┌─────▼─────┐            ┌─────▼─────┐
    │           │            │           │
    │ React     │            │ Zustand   │
    │ Query     │            │ Store     │
    │           │            │           │
    │ • useUsers│            │ • selected│
    │ • useCreate│           │ • auth    │
    │ • useUpdate│           │ • UI state│
    └─────┬─────┘            └─────┬─────┘
          │                        │
          │                        │
    ┌─────▼────────────────────────▼─────┐
    │         SERVICE LAYER              │
    │  • userService.getUsers()          │
    │  • userService.createUser()        │
    └──────────────┬─────────────────────┘
                   │
                   │
            ┌──────▼──────┐
            │   API       │
            │   (api.ts)  │
            └──────┬──────┘
                   │
                   │ HTTP
                   │
            ┌──────▼──────┐
            │  Backend    │
            │   Server    │
            └─────────────┘
```

## 📝 Code Flow Example

### Reading Data Flow:
```
Component
  ↓ calls
useUsers() [React Query Hook]
  ↓ calls
userService.getUsers() [Service]
  ↓ calls
apiService.get('/users') [API]
  ↓ HTTP GET
Backend API
  ↓ returns data
Component receives { data, isLoading, error }
```

### Updating UI State Flow:
```
Component
  ↓ calls
useUserStore().setSelectedUser(user) [Zustand]
  ↓ updates
Store state immediately
  ↓ triggers
Component re-render with new state
```

### Mutating Data Flow:
```
Component
  ↓ calls
useCreateUser().mutate(userData) [React Query]
  ↓ calls
userService.createUser(userData) [Service]
  ↓ calls
apiService.post('/users', userData) [API]
  ↓ HTTP POST
Backend API
  ↓ onSuccess
Invalidate cache → Auto-refetch → Component updates
```

## 🔄 Combined Example

```typescript
// Component uses BOTH

// 1. Fetch server data (React Query)
const { data: users } = useUsers();

// 2. Manage UI state (Zustand)
const { selectedUser, setSelectedUser } = useUserStore();

// 3. User interaction
const handleSelect = (user) => {
  setSelectedUser(user); // Zustand: Update UI state
};

// 4. User saves
const updateUser = useUpdateUser();
updateUser.mutate(data, {
  onSuccess: () => {
    // React Query: Auto-refetch
    // Zustand: Clear selection
    clearSelectedUser();
  }
});
```

