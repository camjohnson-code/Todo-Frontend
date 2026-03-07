import { Link } from 'react-router-dom';

type Props = {};

export default function LandingPage({}: Props) {
  return (
    <main className='flex flex-col items-center justify-center h-screen gap-4 text-center'>
      <h1 className='text-4xl font-extrabold'>Get stuff done</h1>
      <p className='text-secondary-foreground/75 text-sm'>
        A minimal todo app to keep your tasks organized and your mind clear.
      </p>
      <div className='flex gap-4 mt-4'>
        <Link to='/signup'>
          <button className='py-2 px-4 rounded-md text-background bg-chart-2 cursor-pointer font-bold hover:brightness-90 transition-color duration-300'>
            Get Started
          </button>
        </Link>
        <Link to='/login'>
          <button className='py-2 px-4 rounded-md text-white/90 cursor-pointer font-bold hover:bg-gray-500 border border-gray-500/40 transition-color duration-300'>
            Sign In
          </button>
        </Link>
      </div>
    </main>
  );
}
