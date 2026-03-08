import { type RegisterFormData, type SignInFormData } from '@/schemas/authSchemas';

export async function registerUser(data: RegisterFormData) {
  const response = await fetch('http://localhost:5151/api/auth/register', {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(error);
  }

  return response;
}

export async function signIn(data: SignInFormData) {
  const response = await fetch('http://localhost:5151/api/auth/login', {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(error);
  }

  return response;
}
