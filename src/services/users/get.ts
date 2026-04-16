import { API_URL } from '../api';
export async function getUsers() {
const response = await fetch(`${API_URL}/users`, {
method: 'GET',
headers: { 'Content-Type': 'application/json' },
});
const result = await response.json();
if (!response.ok) throw new Error(result.message || 'Erro ao buscar usuários');
return result;
}
export async function getUserById(id: number) {
const response = await fetch(`${API_URL}/users/${id}`, {
method: 'GET',
headers: { 'Content-Type': 'application/json' },
});
const result = await response.json();
if (!response.ok) throw new Error(result.message || 'Erro ao buscar usuário');
return result;
}