import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Link } from 'react-router-dom';

type Props = {};

export default function SignUpPage({}: Props) {
  return (
    <main className='flex flex-col items-center justify-center min-h-screen px-4 py-12 gap-6'>
      <div className='w-full max-w-sm space-y-8'>
        <div className='text-center space-y-2'>
          <h1 className='text-3xl font-extrabold tracking-tight'>Create account</h1>
          <p className='text-muted-foreground text-sm'>Get started with your todo list</p>
        </div>
        <form
          onSubmit={(e) => e.preventDefault()}
          className='rounded-xl border border-border bg-card p-6 shadow-sm space-y-5'
        >
          <div className='space-y-2'>
            <Label htmlFor='name' className='text-foreground'>
              Name
            </Label>
            <Input id='name' type='text' placeholder='Your name' className='h-10' />
          </div>
          <div className='space-y-2'>
            <Label htmlFor='email' className='text-foreground'>
              Email
            </Label>
            <Input id='email' type='email' placeholder='email@email.com' className='h-10' />
          </div>
          <div className='space-y-2'>
            <Label htmlFor='password' className='text-foreground'>
              Password
            </Label>
            <Input id='password' type='password' placeholder='********' className='h-10' />
          </div>
          <button
            type='submit'
            className='cursor-pointer w-full py-2.5 px-4 rounded-md text-background bg-chart-2 font-semibold hover:brightness-95 transition-[filter] duration-200'
          >
            Create account
          </button>
        </form>
      </div>
      <Link to='/' className='text-sm hover:underline cursor-pointer text-muted-foreground'>
        Return Home
      </Link>
    </main>
  );
}
