'use client';

import { RootStoreContext } from '@/context/RootStoreProvider';
import { zodResolver } from '@hookform/resolvers/zod';
import { observer } from 'mobx-react-lite';
import { useRouter } from 'next/navigation';
import React, { useContext, useEffect } from 'react';
import { SubmitHandler, useForm } from 'react-hook-form';
import { z } from 'zod';

const schema = z.object({
  name: z.string(),
  cost: z.number(),
  seller: z.number(),
});

type FormData = z.infer<typeof schema>;

const ColorCard = () => {
  const { colorStore, sellerStore } = useContext(RootStoreContext);
  const router = useRouter();

  useEffect(() => {
    sellerStore.fetchSellers();
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit: SubmitHandler<FormData> = async (data) => {
    try {
      await colorStore.createColor(data);
      router.push('./');
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="flex-1/2 rounded-lg border p-4">
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="flex flex-col space-y-4">
          <div className="flex flex-col space-y-2">
            <label className="flex items-center space-x-2">
              <span className="w-24">Название:</span>
              <input
                {...register('name')}
                className="h-full w-60 rounded border p-1"
              />
              {errors.name && <p>{errors.name.message}</p>}
            </label>
            <label className="flex items-center space-x-2">
              <span className="w-24">Стоимость:</span>
              <input
                {...register('cost', { valueAsNumber: true })}
                type="number"
                className="h-full w-60 rounded border p-1"
              />
              {errors.cost && <p>{errors.cost.message}</p>}
            </label>
            <label className="flex items-center space-x-2">
              <span className="w-24">Продавец:</span>
              <select
                {...register('seller', { valueAsNumber: true })}
                className="h-full w-60 rounded border p-1"
              >
                {sellerStore.sellers.map((seller) => (
                  <option key={seller.id} value={seller.id}>
                    {seller.name}
                  </option>
                ))}
              </select>
              {errors.seller && <p>{errors.seller.message}</p>}
            </label>
          </div>

          <div className="flex space-x-4">
            <button
              type="submit"
              className="cursor-pointer rounded bg-green-500 px-3 py-2 text-white transition hover:bg-green-600"
            >
              Сохранить
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default observer(ColorCard);
