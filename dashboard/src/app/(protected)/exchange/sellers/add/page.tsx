import React from 'react';
import SellerCreate from './SellerCreate';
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
      <SellerCreate />
    </div>
  );
};

export default Page;
