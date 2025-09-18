"use client";
import { CuarteleroField } from '@/app/lib/definitions';
import Link from 'next/link';
import {
  UserCircleIcon,
} from '@heroicons/react/24/outline';
import { Button } from '@/app/ui/button';
import { createCuartelero } from '@/app/lib/actions';
import { useActionState } from 'react';
import { StateCuartelero } from '@/app/lib/schemas';

export default function Form() {
  const initialState: StateCuartelero = { message: null, errors: {} }
  const [state, formAction] = useActionState(createCuartelero, initialState);
  return (
    <form action={formAction}>
      <div className="rounded-md bg-gray-50 p-4 md:p-6">
        {/* Cuartelero Name */}
        <div className="mb-4">
          <label htmlFor="cuartelero" className="mb-2 block text-sm font-medium">
            Nombre cuartelero
          </label>
          <div className="relative mt-2 rounded-md">
            <div className="relative">
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Nombre del cuartelero"
                className="peer block w-full rounded-md border border-gray-200 py-2 pl-10 text-sm outline-2 placeholder:text-gray-500"
                aria-describedby="cuartelero-error"
              />
              <UserCircleIcon className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500 peer-focus:text-gray-900" />
            </div>
            <div id="cuartelero-error" aria-live="polite" aria-atomic="true">
              {state.errors?.name &&
                state.errors.name.map((error: string) => (
                  <p className="mt-2 text-sm text-red-500" key={error}>
                    {error}
                  </p>
                ))}
            </div>
          </div>
        </div>
        {/* Image URL */}
        <div className="mb-4">
          <label htmlFor="url_image" className="mb-2 block text-sm font-medium">
            Foto (formato .png, .jpg, .jpeg)
          </label>
          <input
            id="url_image"
            name="url_image"
            type="file"
            accept="image/*"
            className="block w-full text-sm text-gray-600
              file:mr-4 file:rounded-md file:border-0
              file:bg-gray-100 file:px-4 file:py-2
              file:text-sm file:font-medium file:text-gray-700
              hover:file:bg-gray-200"
          />
        </div>
      </div>
      <div className="mt-6 flex justify-end gap-4">
        <Link
          href="/dashboard/invoices"
          className="flex h-10 items-center rounded-lg bg-gray-100 px-4 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-200"
        >
          Cancelar
        </Link>
        <Button type="submit">Crear Cuartelero</Button>
      </div>
    </form>
  );
}
