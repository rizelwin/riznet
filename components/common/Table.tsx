'use client';

import { TableHTMLAttributes, TdHTMLAttributes, ThHTMLAttributes } from 'react';

export function Table({ className = '', children, ...props }: TableHTMLAttributes<HTMLTableElement>) {
  return (
    <div className="w-full overflow-x-auto">
      <table className={`w-full text-left border-collapse ${className}`} {...props}>
        {children}
      </table>
    </div>
  );
}

export function TableHeader({ className = '', children, ...props }: TableHTMLAttributes<HTMLTableSectionElement>) {
  return <thead className={`border-b-2 border-zinc-800 ${className}`} {...props}>{children}</thead>;
}

export function TableBody({ className = '', children, ...props }: TableHTMLAttributes<HTMLTableSectionElement>) {
  return <tbody className={className} {...props}>{children}</tbody>;
}

export function TableRow({ className = '', children, ...props }: TableHTMLAttributes<HTMLTableRowElement>) {
  return (
    <tr className={`border-b border-zinc-800/50 hover:bg-zinc-800/20 transition-colors ${className}`} {...props}>
      {children}
    </tr>
  );
}

export function TableHead({ className = '', children, ...props }: ThHTMLAttributes<HTMLTableCellElement>) {
  return (
    <th className={`py-4 px-4 text-zinc-400 font-semibold text-sm ${className}`} {...props}>
      {children}
    </th>
  );
}

export function TableCell({ className = '', children, ...props }: TdHTMLAttributes<HTMLTableCellElement>) {
  return (
    <td className={`py-4 px-4 text-zinc-300 text-sm ${className}`} {...props}>
      {children}
    </td>
  );
}