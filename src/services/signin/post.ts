import { API_URL } from '../api';

export async function signIn(data: { email: string; password: string }) {
const response = await fetch(`${API_URL}/users/signin`, {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify(data),
});
const result = await response.json();
if (!response.ok) throw new Error(result.message || 'Erro ao fazer login');
return result;
}