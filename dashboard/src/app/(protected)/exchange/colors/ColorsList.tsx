'use client';

import { RootStoreContext } from '@/context/RootStoreProvider';
import { observer } from 'mobx-react-lite';
import React, { useContext, useEffect } from 'react';
import Link from 'next/link';

const ColorsList = () => {
  const { colorStore } = useContext(RootStoreContext);

  useEffect(() => {
    colorStore.fetchColors();
  }, []);

  return (
    <div className="flex w-full flex-col space-y-2">
      <div className='flex'>
        <Link href="colors/add" className="cursor-pointer rounded bg-green-500 px-3 py-2 text-white transition hover:bg-green-600">
          Добавить
        </Link>
      </div>

      <div className="flex-1/2 rounded-lg border p-4">
        <div className="flex flex-col space-y-2">
          {colorStore.isLoading && colorStore.colors
            ? 'Загрузка...'
            : colorStore.colors.map((color) => (
                <div
                  key={color.id}
                  className="flex items-center justify-between rounded border p-2"
                >
                  <Link
                    href={`colors/${color.id}`}
                    className="text-blue-600 underline underline-offset-3 hover:cursor-pointer hover:text-blue-700"
                  >
                    {color.name}
                  </Link>

                  <button
                    onClick={() => colorStore.deleteColor(color.id)}
                    className="cursor-pointer rounded bg-red-500 px-3 py-1 text-white transition hover:bg-red-600"
                  >
                    Удалить
                  </button>
                </div>
              ))}
        </div>
      </div>
    </div>
  );
};

export default observer(ColorsList);
