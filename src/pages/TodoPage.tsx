import { useState } from 'react';
import { Card } from '@/components/ui/card';
import clsx from 'clsx';

type Props = {};

type Todo = {
  id: number;
  title: string;
  description?: string;
  status: 'pending' | 'completed';
};

const sampleTodos: Todo[] = [
  { id: 1, title: 'Buy groceries', description: 'Milk, Bread, Eggs', status: 'pending' },
  {
    id: 2,
    title: 'Walk the dog',
    description: 'Take Fido for a walk in the park',
    status: 'completed',
  },
  {
    id: 3,
    title: 'Read a book',
    description: 'Finish reading "The Great Gatsby"',
    status: 'pending',
  },
  { id: 1, title: 'Buy groceries', description: 'Milk, Bread, Eggs', status: 'pending' },
  {
    id: 2,
    title: 'Walk the dog',
    description: 'Take Fido for a walk in the park',
    status: 'completed',
  },
  {
    id: 3,
    title: 'Read a book',
    description: 'Finish reading "The Great Gatsby"',
    status: 'pending',
  },
  { id: 1, title: 'Buy groceries', description: 'Milk, Bread, Eggs', status: 'pending' },
  {
    id: 2,
    title: 'Walk the dog',
    description: 'Take Fido for a walk in the park',
    status: 'completed',
  },
  {
    id: 3,
    title: 'Read a book',
    description: 'Finish reading "The Great Gatsby"',
    status: 'pending',
  },
  { id: 1, title: 'Buy groceries', description: 'Milk, Bread, Eggs', status: 'pending' },
  {
    id: 2,
    title: 'Walk the dog',
    description: 'Take Fido for a walk in the park',
    status: 'completed',
  },
  {
    id: 3,
    title: 'Read a book',
    description: 'Finish reading "The Great Gatsby"',
    status: 'pending',
  },
  { id: 1, title: 'Buy groceries', description: 'Milk, Bread, Eggs', status: 'pending' },
  {
    id: 2,
    title: 'Walk the dog',
    description: 'Take Fido for a walk in the park',
    status: 'completed',
  },
  {
    id: 3,
    title: 'Read a book',
    description: 'Finish reading "The Great Gatsby"',
    status: 'pending',
  },
  { id: 1, title: 'Buy groceries', description: 'Milk, Bread, Eggs', status: 'pending' },
  {
    id: 2,
    title: 'Walk the dog',
    description: 'Take Fido for a walk in the park',
    status: 'completed',
  },
  {
    id: 3,
    title: 'Read a book',
    description: 'Finish reading "The Great Gatsby"',
    status: 'pending',
  },
  { id: 1, title: 'Buy groceries', description: 'Milk, Bread, Eggs', status: 'pending' },
  {
    id: 2,
    title: 'Walk the dog',
    description: 'Take Fido for a walk in the park',
    status: 'completed',
  },
  {
    id: 3,
    title: 'Read a book',
    description: 'Finish reading "The Great Gatsby"',
    status: 'pending',
  },
  { id: 1, title: 'Buy groceries', description: 'Milk, Bread, Eggs', status: 'pending' },
  {
    id: 2,
    title: 'Walk the dog',
    description: 'Take Fido for a walk in the park',
    status: 'completed',
  },
  {
    id: 3,
    title: 'Read a book',
    description: 'Finish reading "The Great Gatsby"',
    status: 'pending',
  },
];

export default function TodoPage({}: Props) {
  const [todos, setTodos] = useState<Todo[]>(sampleTodos);

  function handleAddTodo(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
  }

  return (
    <main className='flex h-screen flex-col items-center overflow-hidden px-4 py-12 gap-6'>
      <h1 className='text-3xl font-bold'>Todo Page</h1>
      <form onSubmit={(e) => handleAddTodo(e)} className='flex flex-col items-center'>
        <div className='flex gap-4'>
          <input
            required
            type='text'
            placeholder='Title'
            max={50}
            className='border border-gray-300 rounded-md px-4 py-2 w-full max-w-sm'
          />
          <input
            type='text'
            placeholder='Description'
            max={100}
            className='border border-gray-300 rounded-md px-4 py-2 w-full max-w-sm'
          />
        </div>
        <button
          type='submit'
          className='cursor-pointer mt-4 py-2 px-4 rounded-md text-background bg-chart-2 font-semibold hover:brightness-95 transition-[filter] duration-200'
        >
          Add Todo
        </button>
      </form>
      <section
        className={clsx(
          'flex min-h-0 flex-1 w-full flex-wrap justify-center gap-4 overflow-auto p-4',
          todos.length === 0 && 'flex items-center',
        )}
      >
        {todos.length === 0 && <p className='text-muted-foreground'>No todos yet</p>}
        {todos.map((todo, index) => (
          <Card
            key={index}
            title={todo.title}
            className={clsx(
              'hover:scale-102 transition-scale duration-300 ease-in-out flex h-52 w-72 shrink-0 flex-col rounded-xl border border-border bg-card p-6 shadow-sm',
              todo.status === 'completed' && 'opacity-40 line-through',
            )}
          >
            <p
              className={clsx(
                'min-h-0 flex-1 overflow-auto text-muted-foreground text-center',
                todo.status === 'completed' && 'line-through',
              )}
            >
              {todo.description}
            </p>
            <div className='mt-4 flex shrink-0 justify-center gap-4'>
              <button className='rounded-md p-2 bg-chart-2/80 cursor-pointer hover:bg-chart-2 transition-colors duration-200'>
                Complete
              </button>
              <button className='rounded-md p-2 bg-destructive/80 cursor-pointer hover:bg-destructive transition-colors duration-200'>
                Delete
              </button>
            </div>
          </Card>
        ))}
      </section>
    </main>
  );
}
