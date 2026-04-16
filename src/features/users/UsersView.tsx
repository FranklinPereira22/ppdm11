import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import { useUsers } from './UsersViewModel';
import { MainTemplate } from '@/src/components/templates/MainLayout';
import { Header } from '@/src/components/organisms/Header';
import { useRouter } from 'expo-router';

export default function UsersView() {
  const { user, form, loading, error, success, handleChange, handleUpdate, handleDelete } = useUsers();
  const router = useRouter();

  const confirmDelete = () => {
    Alert.alert(
      'Excluir conta',
      'Tem certeza? Essa ação não pode ser desfeita.',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Excluir', style: 'destructive', onPress: handleDelete },
      ]
    );
  };

  return (
    <MainTemplate>
      <Header
        title="Meu Perfil"
        onBack={() => router.back()}
        userName={user?.name}
        userAvatar={user?.avatar}
      />
      <View style={styles.content}>
        {error && <Text style={styles.error}>{error}</Text>}
        {success && <Text style={styles.success}>{success}</Text>}

        <Text style={styles.label}>Nome</Text>
        <TextInput
          style={styles.input}
          value={form.name}
          onChangeText={v => handleChange('name', v)}
          placeholder="Seu nome"
        />

        <Text style={styles.label}>E-mail</Text>
        <TextInput
          style={styles.input}
          value={form.email}
          onChangeText={v => handleChange('email', v)}
          placeholder="Seu e-mail"
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Text style={styles.label}>Nova senha (opcional)</Text>
        <TextInput
          style={styles.input}
          value={form.password}
          onChangeText={v => handleChange('password', v)}
          placeholder="Deixe em branco para manter"
          secureTextEntry
        />

        <TouchableOpacity style={styles.buttonPrimary} onPress={handleUpdate} disabled={loading}>
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Salvar alterações</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity style={styles.buttonDanger} onPress={confirmDelete} disabled={loading}>
          <Text style={styles.buttonText}>Excluir minha conta</Text>
        </TouchableOpacity>
      </View>
    </MainTemplate>
  );
}

const styles = StyleSheet.create({
  content: { marginTop: 24 },
  label: { 
    fontSize: 13, 
    fontWeight: '600', 
    color: '#374151', 
    marginBottom: 4 
  },
  input: { 
    backgroundColor: '#fff', 
    borderWidth: 1, 
    borderColor: '#e5e7eb', 
    borderRadius: 10, 
    padding: 14, 
    marginBottom: 16, 
    fontSize: 15 
  },
  buttonPrimary: { 
    backgroundColor: '#111', 
    borderRadius: 10, 
    padding: 16, 
    alignItems: 'center', 
    marginBottom: 12 
  },
  buttonDanger: { 
    backgroundColor: '#ef4444', 
    borderRadius: 10, 
    padding: 16, 
    alignItems: 'center' 
  },
  buttonText: { 
    color: '#fff', 
    fontWeight: '600', 
    fontSize: 15 
  },
  error: { 
    color: '#ef4444', 
    marginBottom: 12, 
    fontSize: 13 
  },
  success: { 
    color: '#10b981', 
    marginBottom: 12, 
    fontSize: 13 
  },
});