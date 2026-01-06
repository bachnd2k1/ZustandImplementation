// Custom hook that combines React Query with Zustand
import { useUser } from '../queries/userQueries';
import { useUserStore } from '../stores/userStore';

export const useUserWithStore = (id: string) => {
  const { data: user, isLoading, error } = useUser(id);
  const { selectedUser, setSelectedUser, clearSelectedUser } = useUserStore();

  return {
    user: user || selectedUser,
    isLoading,
    error,
    setSelectedUser,
    clearSelectedUser,
  };
};

