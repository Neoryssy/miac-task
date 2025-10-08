'use client';

import { RootStoreContext } from '@/context/RootStoreProvider';
import { observer } from 'mobx-react-lite';
import React, { useContext, useEffect } from 'react';
import Link from 'next/link';

const SellersList = () => {
  const { sellerStore } = useContext(RootStoreContext);

  useEffect(() => {
    sellerStore.fetchSellers();
  }, []);

  return (
    <div className="flex w-full flex-col space-y-2">
      <div className="flex">
        <Link
          href="sellers/add"
          className="cursor-pointer rounded bg-green-500 px-3 py-2 text-white transition hover:bg-green-600"
        >
          Добавить
        </Link>
      </div>

      <div className="flex-1/2 rounded-lg border p-4">
        <div className="flex flex-col space-y-2">
          {sellerStore.isLoading && sellerStore.sellers
            ? 'Загрузка...'
            : sellerStore.sellers.map((seller) => (
                <div
                  key={seller.id}
                  className="flex items-center justify-between rounded border p-2"
                >
                  <Link
                    href={`sellers/${seller.id}`}
                    className="text-blue-600 underline underline-offset-3 hover:cursor-pointer hover:text-blue-700"
                  >
                    {seller.name}
                  </Link>

                  <button
                    onClick={() => sellerStore.deleteSeller(seller.id)}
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

export default observer(SellersList);
