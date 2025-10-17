import React from 'react';

const Table: React.FC<{ children: React.ReactNode, className?: string }> = ({ children, className }) => (
  <div className="w-full overflow-x-auto">
    <table className={`w-full text-sm text-left text-text-secondary ${className}`}>
        {children}
    </table>
  </div>
);

const TableHeader: React.FC<{ children: React.ReactNode, className?: string }> = ({ children, className }) => (
  <thead className={`text-xs text-text-secondary uppercase bg-slate-50 ${className}`}>
    {children}
  </thead>
);

const TableBody: React.FC<{ children: React.ReactNode, className?: string }> = ({ children, className }) => (
  <tbody className={`bg-surface divide-y divide-border ${className}`}>
    {children}
  </tbody>
);

const TableRow: React.FC<{ children: React.ReactNode, className?: string }> = ({ children, className }) => (
  <tr className={`hover:bg-slate-50/50 ${className}`}>
    {children}
  </tr>
);

const TableHead: React.FC<{ children: React.ReactNode, className?: string }> = ({ children, className }) => (
  <th scope="col" className={`px-6 py-3 font-medium ${className}`}>
    {children}
  </th>
);

const TableCell: React.FC<{ children: React.ReactNode, className?: string }> = ({ children, className }) => (
  <td className={`px-6 py-3 whitespace-nowrap ${className}`}>
    {children}
  </td>
);

export { Table, TableHeader, TableBody, TableRow, TableHead, TableCell };