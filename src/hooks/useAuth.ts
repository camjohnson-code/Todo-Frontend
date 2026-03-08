import { type RegisterFormData, type SignInFormData } from '@/schemas/authSchemas';
import { registerUser, signIn } from '@/api/auth';
import { useMutation } from '@tanstack/react-query';

export function useRegister() {
  return useMutation({
    mutationFn: (data: RegisterFormData) => registerUser(data),
  });
}

export function useLogin() {
  return useMutation({
    mutationFn: (data: SignInFormData) => signIn(data),
  });
}
