'use client';

import { RootStoreContext } from '@/context/RootStoreProvider';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useContext } from 'react';
import { SubmitHandler, useForm } from 'react-hook-form';
import { z } from 'zod';

const schema = z
  .object({
    email: z
      .string()
      .nonempty('Поле не может быть пустым')
      .email('Email не валиден'),
    password: z.string().min(6, 'Пароль должен содержать минимум 6 символов'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Пароли не совпадают',
    path: ['confirmPassword'],
  });

type FormData = z.infer<typeof schema>;

export default function LoginPage() {
  const { authStore } = useContext(RootStoreContext);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    mode: 'all',
  });

  const onSubmit: SubmitHandler<FormData> = async ({ email, password }) => {
    try {
      await authStore.register(email, password);
      router.push('/');
    } catch (err) {
      setError('root', { message: 'Ошибка отправки' });
    }
  };

  return (
    <div className="flex flex-1 flex-col justify-center px-6 py-12">
      <h2 className="text-center text-2xl leading-9 font-bold tracking-tight text-gray-900">
        Регистрация
      </h2>

      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label htmlFor="email" className="text-sm text-gray-900">
            Email
          </label>
          <div className="mt-2">
            <input
              {...register('email')}
              id="email"
              className={`w-full rounded-sm border px-2 py-1 ${errors.email && 'outline outline-red-500'}`}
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
              className={`w-full rounded-sm border px-2 py-1 ${errors.password && 'outline outline-red-500'}`}
            />
            {errors.password && (
              <p className="text-sm text-red-500">{errors.password.message}</p>
            )}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label className="text-sm text-gray-900">Повторить пароль</label>
          </div>
          <div className="mt-2">
            <input
              type="password"
              {...register('confirmPassword')}
              className={`w-full rounded-sm border px-2 py-1 ${errors.confirmPassword && 'outline outline-red-500'}`}
            />
            {errors.confirmPassword && (
              <p className="text-sm text-red-500">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>
        </div>

        {errors.root && (
          <p className="text-sm text-red-500">{errors.root.message}</p>
        )}

        <div className="flex justify-center">
          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700 active:bg-blue-800"
          >
            Регистрация
          </button>
        </div>
      </form>

      <p className="mt-3 flex justify-center space-x-1 text-sm text-gray-500">
        <span>Уже зарегистрированы?</span>
        <a href="/login" className="transition hover:text-blue-600">
          Войти
        </a>
      </p>
    </div>
  );
}
