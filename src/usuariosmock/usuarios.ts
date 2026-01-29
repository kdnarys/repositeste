import type { AuthUser } from '@/lib/auth';

type Credentials = { email: string; password: string };

const users: Array<AuthUser & { password: string }> = [
  {
    id: 1,
    nome: 'Administrador',
    email: 'admin@example.com',
    password: 'admin123',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 2,
    nome: 'Usuário Teste',
    email: 'user@example.com',
    password: 'userpass',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];
// Função mock de autenticação
export async function authenticate({ email, password }: Credentials) {
  // Simula atraso de rede
  await new Promise((res) => setTimeout(res, 200));

  const found = users.find((u) => u.email === email && u.password === password);
  if (!found) {
    throw new Error('Credenciais inválidas');
  }

  const { password: _p, ...user } = found;
  const token = `mock-token-${found.id}`;

  return { token, user } as { token: string; user: AuthUser };
}
