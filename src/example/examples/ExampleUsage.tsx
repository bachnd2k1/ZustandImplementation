/**
 * Example Usage: Complete integration of Zustand + React Query
 * 
 * This file demonstrates how to use both Zustand and React Query together
 * in a React Native component.
 */

import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { useUsers, useCreateUser } from '../queries/userQueries';
import { useUserStore } from '../stores/userStore';
import { User } from '../types';

export const ExampleUsage: React.FC = () => {
  // React Query: Fetch server data
  const { data: users, isLoading, error, refetch } = useUsers();
  const createUserMutation = useCreateUser();

  // Zustand: Manage UI state
  const { selectedUser, setSelectedUser, clearSelectedUser } = useUserStore();

  const handleCreateUser = () => {
    createUserMutation.mutate(
      { name: 'New User', email: 'newuser@example.com' },
      {
        onSuccess: () => {
          // React Query automatically refetches and updates the cache
          console.log('User created successfully!');
        },
        onError: (error) => {
          console.error('Failed to create user:', error);
        },
      },
    );
  };

  const handleSelectUser = (user: User) => {
    // Zustand: Update local UI state
    setSelectedUser(user);
  };

  if (isLoading) {
    return (
      <View style={styles.container}>
        <Text>Loading users...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.container}>
        <Text>Error: {error.message}</Text>
        <Button title="Retry" onPress={() => refetch()} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Users List</Text>
      
      {/* Display users from React Query */}
      {users?.map((user) => (
        <View key={user.id} style={styles.userItem}>
          <Text>{user.name}</Text>
          <Button
            title="Select"
            onPress={() => handleSelectUser(user)}
          />
        </View>
      ))}

      {/* Display selected user from Zustand */}
      {selectedUser && (
        <View style={styles.selectedUser}>
          <Text style={styles.selectedTitle}>Selected User:</Text>
          <Text>{selectedUser.name}</Text>
          <Text>{selectedUser.email}</Text>
          <Button title="Clear Selection" onPress={clearSelectedUser} />
        </View>
      )}

      {/* Create new user */}
      <Button
        title="Create User"
        onPress={handleCreateUser}
        disabled={createUserMutation.isPending}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  userItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
    marginBottom: 10,
    backgroundColor: '#f0f0f0',
    borderRadius: 5,
  },
  selectedUser: {
    marginTop: 20,
    padding: 15,
    backgroundColor: '#e3f2fd',
    borderRadius: 5,
  },
  selectedTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
});

/**
 * Key Takeaways:
 * 
 * 1. React Query (useUsers, useCreateUser):
 *    - Handles server state, caching, and refetching
 *    - Automatically manages loading and error states
 *    - Invalidates cache on mutations
 * 
 * 2. Zustand (useUserStore):
 *    - Manages UI state (selectedUser)
 *    - Simple, lightweight state updates
 *    - No need for context providers
 * 
 * 3. Integration:
 *    - Use React Query for data that comes from the server
 *    - Use Zustand for UI state that doesn't need to be synced with server
 *    - They work independently but can be combined when needed
 */

