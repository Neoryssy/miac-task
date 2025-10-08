'use client';

import { useParams } from 'next/navigation';
import React, { useContext, useEffect } from 'react';
import SellerCard from './SellerCard';
import { RootStoreContext } from '@/context/RootStoreProvider';
import { observer } from 'mobx-react-lite';
import Link from 'next/link';

const Page = () => {
  const { id } = useParams<{ id: string }>();
  const { sellerStore } = useContext(RootStoreContext);

  useEffect(() => {
    sellerStore.fetchSeller(id);
  }, [id]);

  return (
    <div>
      {sellerStore.isLoading ? (
        'Загрузка'
      ) : (
        <div className="flex flex-col space-y-2">
          <Link
            href={'./'}
            className="text-blue-600 underline underline-offset-3 hover:cursor-pointer hover:text-blue-700"
          >
            Назад
          </Link>
          {sellerStore.selectedSeller ? <SellerCard id={id} /> : '404'}
        </div>
      )}
    </div>
  );
};

export default observer(Page);
