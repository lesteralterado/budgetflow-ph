import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={twMerge(clsx('animate-pulse rounded-md bg-gray-200'), className)}
      {...props}
    />
  );
}

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
