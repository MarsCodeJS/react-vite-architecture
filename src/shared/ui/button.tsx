import type { ButtonHTMLAttributes, PropsWithChildren } from 'react';

type ButtonProps = PropsWithChildren<ButtonHTMLAttributes<HTMLButtonElement>>;

export const Button = ({ children, ...props }: ButtonProps) => {
  return (
    <button
      {...props}
      className={[
        'rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700',
        props.className ?? '',
      ].join(' ')}
    >
      {children}
    </button>
  );
};
