import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { useSignUp } from './SignUpViewModel';
import { useRouter } from 'expo-router';

export default function SignUpView() {
  const { form, loading, error, handleChange, handleSubmit } = useSignUp();
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Criar conta</Text>

      {error && <Text style={styles.error}>{error}</Text>}

      <TextInput
        style={styles.input}
        placeholder="Nome"
        value={form.name}
        onChangeText={(v) => handleChange('name', v)}
      />

      <TextInput
        style={styles.input}
        placeholder="E-mail"
        value={form.email}
        onChangeText={(v) => handleChange('email', v)}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Senha"
        value={form.password}
        onChangeText={(v) => handleChange('password', v)}
        secureTextEntry
      />

      <TouchableOpacity 
        style={styles.button} 
        onPress={handleSubmit} 
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Cadastrar</Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push('/signin')}>
        <Text style={styles.link}>Já tem conta? Entrar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: 'center', 
    padding: 24, 
    backgroundColor: '#f9fafb' 
  },
  title: { 
    fontSize: 28, 
    fontWeight: '700', 
    marginBottom: 24, 
    color: '#111' 
  },
  input: { 
    backgroundColor: '#fff', 
    borderWidth: 1, 
    borderColor: '#e5e7eb', 
    borderRadius: 10, 
    padding: 14, 
    marginBottom: 12, 
    fontSize: 15 
  },
  button: { 
    backgroundColor: '#111', 
    borderRadius: 10, 
    padding: 16, 
    alignItems: 'center', 
    marginTop: 4 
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
  link: { 
    textAlign: 'center', 
    marginTop: 16, 
    color: '#6b7280', 
    fontSize: 14 
  },
});