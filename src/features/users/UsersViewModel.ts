import { useState, useEffect } from 'react';
import { useRouter } from 'expo-router';
import { getUserById } from '@/src/services/users/get';
import { updateUser } from '@/src/services/users/put';
import { deleteUser } from '@/src/services/users/delete';
import { User, UpdateUserForm } from './UsersModel';

// Troque pelo ID real do usuário logado (futuramente virá do contexto/auth)
const LOGGED_USER_ID = 1;

export const useUsers = () => {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [form, setForm] = useState<UpdateUserForm>({
    name: '',
    email: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const data = await getUserById(LOGGED_USER_ID);
        setUser(data);
        setForm({ name: data.name, email: data.email, password: '' });
      } catch (e: any) {
        setError(e.message);
      }
    }
    load();
  }, []);

  const handleChange = (field: keyof UpdateUserForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleUpdate = async () => {
    setLoading(true);
    setError(null);
    setSuccess(null);
    try {
      const payload: any = { name: form.name, email: form.email };
      if (form.password) payload.password = form.password;

      const updated = await updateUser(LOGGED_USER_ID, payload);
      setUser(updated);
      setSuccess('Perfil atualizado com sucesso!');
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    setLoading(true);
    try {
      await deleteUser(LOGGED_USER_ID);
      router.replace('/signin');
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return {
    user,
    form,
    loading,
    error,
    success,
    handleChange,
    handleUpdate,
    handleDelete,
  };
};