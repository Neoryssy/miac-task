'use client';

import { useParams } from 'next/navigation';
import React, { useContext, useEffect } from 'react';
import ColorCard from './ColorCard';
import { RootStoreContext } from '@/context/RootStoreProvider';
import { observer } from 'mobx-react-lite';
import Link from 'next/link';

const Page = () => {
  const { id } = useParams<{ id: string }>();
  const { colorStore } = useContext(RootStoreContext);

  useEffect(() => {
    colorStore.fetchColor(id);
  }, [id]);

  return (
    <div>
      {colorStore.isLoading ? (
        'Загрузка'
      ) : (
        <div className="flex flex-col space-y-2">
          <Link
            href={'./'}
            className="text-blue-600 underline underline-offset-3 hover:cursor-pointer hover:text-blue-700"
          >
            Назад
          </Link>
          {colorStore.selectedColor ? <ColorCard id={id} /> : '404'}
        </div>
      )}
    </div>
  );
};

export default observer(Page);
