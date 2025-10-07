'use client';

import { PersonalForm } from '@/app/lib/definitions';
import {
  UserCircleIcon,
} from '@heroicons/react/24/outline';
import Link from 'next/link';
import { Button } from '@/app/ui/button';
import { updatePersonal } from '@/app/lib/actions';
import { useActionState, useState } from 'react';
import { StatePersonal } from '@/app/lib/schemas';
import { jerarquias, situaciones } from '@/app/lib/definitions';

export default function EditPersonalForm({
  personal,
}: {
  personal: PersonalForm;
}) {
  const initialState: StatePersonal = { message: null, errors: {} };
  const updatePersonalWithId = updatePersonal.bind(null, personal.id);
  const [state, formAction] = useActionState(updatePersonalWithId, initialState);
  const [previewImage, setPreviewImage] = useState<string | null>(personal.image_url || "/images/Operador.png");
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Crear URL temporal para previsualizar
      const url = URL.createObjectURL(file);
      setPreviewImage(url);
    }
  };

  return (
    <form action={formAction}>
      <div className="rounded-md bg-gray-50 p-4 md:p-6">
        {/* Personal Name */}
        <div className="mb-4">
          <label htmlFor="name" className="mb-2 block text-sm font-medium">
            Nombre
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
                defaultValue={personal.name}
              />
              <UserCircleIcon className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500 peer-focus:text-gray-900" />
            </div>
            <div id="name-error" aria-live="polite" aria-atomic="true">
              {state.errors?.name &&
                state.errors.name.map((error: string) => (
                  <p className="mt-2 text-sm text-red-500" key={error}>
                    {error}
                  </p>
                ))}
            </div>
          </div>
        </div>
        {/* Jerarquía */}
        <div className="mb-4">
          <label htmlFor="cargo" className="mb-2 block text-sm font-medium">
            Jerarquía
          </label>
          <div className="relative">
            <select
              id="cargo"
              name="cargo"
              className="peer block w-full cursor-pointer rounded-md border border-gray-200 py-2 text-sm outline-2 placeholder:text-gray-500"
              aria-describedby="cargo-error"
              defaultValue={personal.cargo || ""}
            >
              <option value="" disabled>
                Seleccione una jerarquía
              </option>
              {jerarquias.map((jerarquia) => (
                <option key={jerarquia.id} value={jerarquia.id}>
                  {jerarquia.name}
                </option>
              ))}
            </select>
          </div>
          <div id="cargo-error" aria-live="polite" aria-atomic="true">
            {state.errors?.cargo &&
              state.errors.cargo.map((error: string) => (
                <p className="mt-2 text-sm text-red-500" key={error}>
                  {error}
                </p>
              ))}
          </div>
        </div>
        {/* Chofer */}
        <div className="mb-4">
          <label htmlFor="chofer" className="mb-2 block text-sm font-medium">
            Es chofer
          </label>
          <input defaultChecked={personal.chofer} type="checkbox" name="chofer" id="chofer" className="peer h-5 w-5 cursor-pointer transition-all appearance-none rounded shadow hover:shadow-md border border-slate-300 checked:bg-slate-800 checked:border-slate-800" />
          <div id="chofer-error" aria-live="polite" aria-atomic="true">
            {state.errors?.chofer &&
              state.errors.chofer.map((error: string) => (
                <p className="mt-2 text-sm text-red-500" key={error}>
                  {error}
                </p>
              ))}
          </div>
        </div>
        {/* Legajo */}
        <div className="mb-4">
          <label htmlFor="name" className="mb-2 block text-sm font-medium">
            Legajo personal
          </label>
          <div className="relative mt-2 rounded-md">
            <div className="relative">
              <input
                id="legajo"
                name="legajo"
                type="text"
                placeholder="Legajo"
                className="peer block w-full rounded-md border border-gray-200 py-2 text-sm outline-2 placeholder:text-gray-500"
                aria-describedby="legajo-error"
                defaultValue={personal.legajo || ''}
              />
            </div>
            <div id="legajo-error" aria-live="polite" aria-atomic="true">
              {state.errors?.legajo &&
                state.errors.legajo.map((error: string) => (
                  <p className="mt-2 text-sm text-red-500" key={error}>
                    {error}
                  </p>
                ))}
            </div>
          </div>
        </div>
        {/* Situación */}
        <div className="mb-4">
          <label htmlFor="situacion" className="mb-2 block text-sm font-medium">
            Situación
          </label>
          <div className="relative">
            <select
              id="situacion"
              name="situacion"
              className="peer block w-full cursor-pointer rounded-md border border-gray-200 py-2 text-sm outline-2 placeholder:text-gray-500"
              aria-describedby="situacion-error"
              defaultValue={personal.situacion || ""}
            >
              <option value="" disabled>
                Seleccione una situación
              </option>
              {situaciones.map((situacion) => (
                <option key={situacion.id} value={situacion.id}>
                  {situacion.name}
                </option>
              ))}
            </select>
          </div>
          <div id="situacion-error" aria-live="polite" aria-atomic="true">
            {state.errors?.situacion &&
              state.errors.situacion.map((error: string) => (
                <p className="mt-2 text-sm text-red-500" key={error}>
                  {error}
                </p>
              ))}
          </div>
        </div>
        {/* Image URL */}
        <div className="mb-4">
          <label htmlFor="url_image" className="mb-2 block text-sm font-medium">
            Foto (formato .png, .jpg, .jpeg)
          </label>

          {/* Vista previa de la imagen actual */}
          {previewImage && (
            <div className="mb-2">
              <img
                src={previewImage}
                alt={`Foto de ${personal.name}`}
                className="h-20 w-20 rounded-md object-cover border border-gray-200"
              />
            </div>
          )}

          {/* Input para subir nueva imagen */}
          <input
            id="url_image"
            name="url_image"
            type="file"
            accept="image/*"
            onChange={handleFileChange}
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
          href="/dashboard/personal"
          className="flex h-10 items-center rounded-lg bg-gray-100 px-4 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-200"
        >
          Cancelar
        </Link>
        <Button type="submit">Editar Personal</Button>
      </div>
    </form>
  );
}