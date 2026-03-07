import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Link } from 'react-router-dom';
import { Card } from '@/components/ui/card';

type Props = {};

export default function LoginPage({}: Props) {
  function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    // navigate to todo page for now, will implement auth later
    window.location.href = '/dashboard';
  }

  return (
    <main className='flex flex-col items-center justify-center min-h-screen px-4 py-12'>
      <div className='flex w-full max-w-sm flex-col items-center gap-6'>
        <Card
          title='Sign in'
          className='w-full rounded-xl border border-border bg-card p-6 shadow-sm space-y-5'
        >
        <p className='text-muted-foreground text-sm mb-4'>Get started with your todo list</p>
        <form onSubmit={(e) => handleSubmit(e)} className='space-y-5 w-full'>
          <div className='space-y-2'>
            <Label htmlFor='email' className='text-foreground'>
              Email
            </Label>
            <Input
              required
              id='email'
              type='email'
              placeholder='email@email.com'
              className='h-10'
            />
          </div>
          <div className='space-y-2'>
            <Label htmlFor='password' className='text-foreground'>
              Password
            </Label>
            <Input required id='password' type='password' placeholder='********' className='h-10' />
          </div>
          <button
            type='submit'
            className='cursor-pointer w-full py-2.5 px-4 rounded-md text-background bg-chart-2 font-semibold hover:brightness-95 transition-[filter] duration-200'
          >
            Create account
          </button>
        </form>
        </Card>
        <Link to='/' className='text-sm hover:underline cursor-pointer text-muted-foreground'>
          ← Return Home
        </Link>
      </div>
    </main>
  );
}
