import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useCreateUser, useUpdateUser } from '../queries/userQueries';
import { useUserStore } from '../stores/userStore';
import { User } from '../types';

export const UserForm: React.FC = () => {
  const { selectedUser, clearSelectedUser } = useUserStore();
  const createUserMutation = useCreateUser();
  const updateUserMutation = useUpdateUser();

  const [name, setName] = useState(selectedUser?.name || '');
  const [email, setEmail] = useState(selectedUser?.email || '');

  const handleSubmit = () => {
    if (selectedUser) {
      // Update existing user
      updateUserMutation.mutate(
        { id: selectedUser.id, user: { name, email } },
        {
          onSuccess: () => {
            clearSelectedUser();
            setName('');
            setEmail('');
          },
        },
      );
    } else {
      // Create new user
      createUserMutation.mutate(
        { name, email },
        {
          onSuccess: () => {
            setName('');
            setEmail('');
          },
        },
      );
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {selectedUser ? 'Edit User' : 'Create User'}
      </Text>
      <TextInput
        style={styles.input}
        placeholder="Name"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <TouchableOpacity
        style={styles.button}
        onPress={handleSubmit}
        disabled={createUserMutation.isPending || updateUserMutation.isPending}
      >
        <Text style={styles.buttonText}>
          {createUserMutation.isPending || updateUserMutation.isPending
            ? 'Saving...'
            : selectedUser
              ? 'Update'
              : 'Create'}
        </Text>
      </TouchableOpacity>
      {selectedUser && (
        <TouchableOpacity
          style={styles.cancelButton}
          onPress={() => {
            clearSelectedUser();
            setName('');
            setEmail('');
          }}
        >
          <Text style={styles.cancelButtonText}>Cancel</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 5,
    padding: 10,
    marginBottom: 15,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  cancelButton: {
    marginTop: 10,
    padding: 15,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#666',
    fontSize: 16,
  },
});








