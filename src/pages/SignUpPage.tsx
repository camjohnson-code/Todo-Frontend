import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { registerSchema, type RegisterFormData } from '@/schemas/authSchemas';
import { useRegister } from '@/hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import Spinner from '@/assets/spinner.svg?react';
import { clsx } from 'clsx';

type Props = {};

export default function SignUpPage({}: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({ resolver: zodResolver(registerSchema) });
  const navigate = useNavigate();
  const { mutate: submitRegister, isPending, error } = useRegister();

  function onSubmit(data: RegisterFormData) {
    submitRegister(data, {
      onSuccess: () => navigate('/dashboard'),
      onError: () => console.error('Registration failed'),
    });
  }

  return (
    <main className='flex flex-col items-center justify-center min-h-screen px-4 py-12'>
      <div className='flex w-full max-w-sm flex-col items-center gap-6'>
        <Card
          title='Create Account'
          className='w-full rounded-xl border border-border bg-card p-6 shadow-sm space-y-5'
        >
          <p className='text-muted-foreground text-sm mb-4 text-center'>Get started with your todo list</p>
          <form onSubmit={handleSubmit(onSubmit)} className='w-full space-y-5'>
            <div className='space-y-2'>
              <Label htmlFor='name' className='text-foreground'>
                Name
              </Label>
              <Input
                {...register('name')}
                id='name'
                type='text'
                placeholder='Your name'
                className='h-10'
              />
              {errors.name && <p className='text-destructive text-sm'>{errors.name.message}</p>}
            </div>
            <div className='space-y-2'>
              <Label htmlFor='email' className='text-foreground'>
                Email
              </Label>
              <Input
                {...register('email')}
                id='email'
                type='email'
                placeholder='email@email.com'
                className='h-10'
              />
              {errors.email && <p className='text-destructive text-sm'>{errors.email.message}</p>}
            </div>
            <div className='space-y-2'>
              <Label htmlFor='password' className='text-foreground'>
                Password
              </Label>
              <Input
                {...register('password')}
                id='password'
                type='password'
                placeholder='********'
                className='h-10'
              />
              {errors.password && (
                <p className='text-destructive text-sm'>{errors.password.message}</p>
              )}
            </div>
            {error && <p className='text-destructive text-sm text-center'>{error.message}</p>}
            <button
              disabled={isPending}
              type='submit'
              className={clsx(
                'cursor-pointer w-full py-2.5 px-4 rounded-md text-background bg-chart-2 font-semibold hover:brightness-95 transition-[filter] duration-200',
                isPending && 'opacity-50 cursor-not-allowed',
              )}
            >
              <span className='flex items-center justify-center gap-2'>
                {isPending && <Spinner className='animate-spin w-5 h-5' />}
                Create account
              </span>
            </button>
          </form>
          <Link
            className='text-sm text-center mt-4 hover:underline cursor-pointer text-muted-foreground'
            to='/login'
          >
            Already have an account? Sign in
          </Link>
        </Card>
        <Link to='/' className='text-sm hover:underline cursor-pointer text-muted-foreground'>
          ← Return Home
        </Link>
      </div>
    </main>
  );
}
