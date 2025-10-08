import { RootStoreContext } from '@/context/RootStoreProvider';
import { observer } from 'mobx-react-lite';
import React, { useContext, useEffect } from 'react';

interface Props {
  id: number | string;
}

const ColorCard = ({ id }: Props) => {
  const { colorStore, sellerStore } = useContext(RootStoreContext);

  useEffect(() => {
    sellerStore.fetchSellers();
  }, []);

  return (
    <div className="flex-1/2 rounded-lg border p-4">
      <div className="flex flex-col space-y-4">
        <div className="flex flex-col space-y-2">
          <label className="flex items-center space-x-2">
            <span className="w-24">id:</span>
            <input
              type="text"
              value={colorStore.selectedColor?.id}
              onChange={({ target: { value } }) =>
                colorStore.setColorProp('id', value)
              }
              className="h-full rounded border p-1"
            />
          </label>
          <label className="flex items-center space-x-2">
            <span className="w-24">name:</span>
            <input
              type="text"
              value={colorStore.selectedColor?.name}
              onChange={({ target: { value } }) =>
                colorStore.setColorProp('name', value)
              }
              className="h-full rounded border p-1"
            />
          </label>
          <label className="flex items-center space-x-2">
            <span className="w-24">cost:</span>
            <input
              type="number"
              value={colorStore.selectedColor?.cost}
              onChange={({ target: { value } }) =>
                colorStore.setColorProp('cost', value)
              }
              className="h-full rounded border p-1"
            />
          </label>
          <label className="flex items-center space-x-2">
            <span className="w-24">Продавец:</span>
            <select
              value={colorStore.selectedColor?.seller}
              onChange={({ target: { value } }) =>
                colorStore.setColorProp('seller', value)
              }
              className="h-full w-60 rounded border p-1"
            >
              {sellerStore.sellers.map((seller) => (
                <option key={seller.id} value={seller.id}>
                  {seller.name}
                </option>
              ))}
            </select>
          </label>
          {/* <label className="flex items-center space-x-2">
            <span className="w-24">created_at:</span>
            <input
              type="datetime-local"
              value={colorStore.selectedColor?.createdAt
                .toISOString()
                .substring(0, 16)}
              className="h-full rounded border p-1"
            />
          </label>
          <label className="flex items-center space-x-2">
            <span className="w-24">updated_at:</span>
            <input
              type="datetime-local"
              value={colorStore.selectedColor?.updatedAt
                .toISOString()
                .substring(0, 16)}
              className="h-full rounded border p-1"
            />
          </label> */}
        </div>

        <div className="flex space-x-4">
          <button
            onClick={() => colorStore.saveColor()}
            className="cursor-pointer rounded bg-green-500 px-3 py-2 text-white transition hover:bg-green-600"
          >
            Сохранить
          </button>
          <button
            onClick={() => colorStore.deleteColor(id)}
            className="cursor-pointer rounded bg-red-500 px-3 py-2 text-white transition hover:bg-red-600"
          >
            Удалить
          </button>
        </div>
      </div>
    </div>
  );
};

export default observer(ColorCard);
