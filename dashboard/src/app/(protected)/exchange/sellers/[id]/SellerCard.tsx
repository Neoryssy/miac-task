import { RootStoreContext } from '@/context/RootStoreProvider';
import { observer } from 'mobx-react-lite';
import React, { useContext, useEffect } from 'react';

interface Props {
  id: number | string;
}

const SellerCard = ({ id }: Props) => {
  const { sellerStore } = useContext(RootStoreContext);

  return (
    <div className="flex-1/2 rounded-lg border p-4">
      <div className="flex flex-col space-y-4">
        <div className="flex flex-col space-y-2">
          <label className="flex items-center space-x-2">
            <span className="w-24">id:</span>
            <input
              type="text"
              value={sellerStore.selectedSeller?.id}
              onChange={({ target: { value } }) =>
                sellerStore.setSellerProp('id', value)
              }
              className="h-full rounded border p-1"
            />
          </label>
          <label className="flex items-center space-x-2">
            <span className="w-24">name:</span>
            <input
              type="text"
              value={sellerStore.selectedSeller?.name}
              onChange={({ target: { value } }) =>
                sellerStore.setSellerProp('name', value)
              }
              className="h-full rounded border p-1"
            />
          </label>
          {/* <label className="flex items-center space-x-2">
            <span className="w-24">created_at:</span>
            <input
              type="datetime-local"
              value={sellerStore.selectedSeller?.createdAt
                .toISOString()
                .substring(0, 16)}
              className="h-full rounded border p-1"
            />
          </label>
          <label className="flex items-center space-x-2">
            <span className="w-24">updated_at:</span>
            <input
              type="datetime-local"
              value={sellerStore.selectedSeller?.updatedAt
                .toISOString()
                .substring(0, 16)}
              className="h-full rounded border p-1"
            />
          </label> */}
        </div>

        <div className="flex space-x-4">
          <button
            onClick={() => sellerStore.saveSeller()}
            className="cursor-pointer rounded bg-green-500 px-3 py-2 text-white transition hover:bg-green-600"
          >
            Сохранить
          </button>
          <button
            onClick={() => sellerStore.deleteSeller(id)}
            className="cursor-pointer rounded bg-red-500 px-3 py-2 text-white transition hover:bg-red-600"
          >
            Удалить
          </button>
        </div>
      </div>
    </div>
  );
};

export default observer(SellerCard);
