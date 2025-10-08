'use client';

import { RootStoreContext } from '@/context/RootStoreProvider';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useContext } from 'react';
import { SubmitHandler, useForm } from 'react-hook-form';
import { z } from 'zod';

const schema = z.object({
  email: z
    .string()
    .min(1, 'Поле не может быть пустым')
    .email('Email не валиден'),
  password: z.string().min(6, 'Пароль должен содержать минимум 6 символов'),
});

type FormData = z.infer<typeof schema>;

export default function LoginPage() {
  const { authStore } = useContext(RootStoreContext);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit: SubmitHandler<FormData> = async (data) => {
    try {
      await authStore.login(data.email, data.password);
      router.push('/');
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="flex min-h-full flex-1 flex-col justify-center px-6 py-12 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-sm">
        <h2 className="mt-10 text-center text-2xl leading-9 font-bold tracking-tight text-gray-900">
          Войти в аккаунт
        </h2>
      </div>

      <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
        <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
          <div>
            <label htmlFor="email" className="text-sm text-gray-900">
              Email
            </label>
            <div className="mt-2">
              <input
                {...register('email')}
                id="email"
                className={`input-text ${errors.email && 'input-invalid'}`}
              />
              {errors.email && (
                <p className="text-sm text-red-500">{errors.email.message}</p>
              )}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label htmlFor="password" className="text-sm text-gray-900">
                Пароль
              </label>
            </div>
            <div className="mt-2">
              <input
                {...register('password')}
                id="password"
                type="password"
                className="input-text"
              />
              {errors.password && (
                <p className="text-sm text-red-500">
                  {errors.password.message}
                </p>
              )}
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="flex w-full justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm leading-6 font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 focus-visible:outline-solid"
            >
              Войти
            </button>
          </div>
        </form>

        <p className="mt-5 text-center text-sm text-gray-500">
          <a
            href="/register"
            className="leading-6 font-semibold text-indigo-600 hover:text-indigo-500"
          >
            Регистрация
          </a>
        </p>
      </div>
    </div>
  );
}
