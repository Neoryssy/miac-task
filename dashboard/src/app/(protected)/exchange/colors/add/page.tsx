import React from 'react';
import ColorCreate from './ColorCreate';
import Link from 'next/link';

const Page = () => {
  return (
    <div className="flex flex-col space-y-2">
      <Link
        href={'./'}
        className="text-blue-600 underline underline-offset-3 hover:cursor-pointer hover:text-blue-700"
      >
        Назад
      </Link>
      <ColorCreate />
    </div>
  );
};

export default Page;
