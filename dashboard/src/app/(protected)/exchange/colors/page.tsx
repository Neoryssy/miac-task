'use client';

import React from 'react';
import ColorsList from './ColorsList';
import Link from 'next/link';

const ImageEditorPage: React.FC = () => (
  <div className="flex min-h-0 flex-1 flex-col space-y-4">
    <div className="flex flex-col space-y-2">
      <h1 className="text-2xl font-bold">Colors</h1>
      <Link
        href={'./'}
        className="text-blue-600 underline underline-offset-3 hover:cursor-pointer hover:text-blue-700"
      >
        Назад
      </Link>
    </div>

    <div className="flex min-h-0 flex-auto space-x-3">
      <ColorsList />
    </div>
  </div>
);

export default ImageEditorPage;
