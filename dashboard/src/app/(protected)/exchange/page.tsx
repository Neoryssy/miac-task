import Link from 'next/link';
import React from 'react';

const Page = () => {
  return (
    <div className='flex flex-col space-y-2'>
      <Link href="exchange/colors" className="text-blue-600 underline underline-offset-3 hover:cursor-pointer hover:text-blue-700">Colors</Link>
      <Link href="exchange/sellers" className="text-blue-600 underline underline-offset-3 hover:cursor-pointer hover:text-blue-700">Sellers</Link>
    </div>
  );
}

export default Page;
