type Props = {
  children: React.ReactNode;
  title?: string;
  className?: string;
};

function Card({ children, title, className }: Props) {
  return (
    <div className={className}>
      <h2 className='shrink-0 text-2xl font-semibold mb-2 text-center'>{title}</h2>
      <div className='flex min-h-0 flex-1 flex-col'>{children}</div>
    </div>
  );
}

export { Card };
