import Image from 'next/image';
import { lusitana } from '@/app/ui/fonts';
import { FormattedCuartelerosTable } from '@/app/lib/definitions';
import { UpdateCuartelero, DeleteCuartelero } from './buttons';
import { fetchFilteredCuarteleros } from '@/app/lib/data';

export default async function CuartelerosTable({
  query,
  currentPage,
}: {
  query: string;
  currentPage: number;
}) {
  const cuarteleros = await fetchFilteredCuarteleros(query, currentPage);
  return (
    <div className="w-full">
      <div className="mt-6 flow-root">
        <div className="overflow-x-auto">
          <div className="inline-block min-w-full align-middle">
            <div className="overflow-hidden rounded-md bg-gray-50 p-2 md:pt-0">
              <div className="md:hidden">
                {cuarteleros?.map((cuartelero) => (
                  <div
                    key={cuartelero.id}
                    className="mb-2 w-full rounded-md bg-white p-4"
                  >
                    <div className="flex items-center justify-between border-b pb-4">
                      <div>
                        <div className="mb-2 flex items-center">
                          <div className="flex items-center gap-3">
                            <Image
                              src={cuartelero.image_url || '/images/Operador.png'}
                              className="rounded-full"
                              alt={`${cuartelero.name}'s profile picture`}
                              width={28}
                              height={28}
                            />
                            <p>{cuartelero.name}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex w-full items-center justify-between pt-4">
                      <div className="flex justify-end gap-2">
                        <UpdateCuartelero id={cuartelero.id} />
                        <DeleteCuartelero id={cuartelero.id} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <table className="hidden min-w-full rounded-md text-gray-900 md:table">
                <thead className="rounded-md bg-gray-50 text-left text-sm font-normal">
                  <tr>
                    <th scope="col" className="px-4 py-5 font-medium sm:pl-6">
                      Name
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-200 text-gray-900">
                  {cuarteleros.map((cuartelero) => (
                    <tr key={cuartelero.id} className="group">
                      <td className="whitespace-nowrap bg-white py-5 pl-4 pr-3 text-sm text-black group-first-of-type:rounded-md group-last-of-type:rounded-md sm:pl-6">
                        <div className="flex items-center gap-3">
                          <Image
                            src={cuartelero.image_url || '/images/Operador.png'}
                            className="rounded-full"
                            alt={`${cuartelero.name}'s profile picture`}
                            width={28}
                            height={28}
                          />
                          <p>{cuartelero.name}</p>
                        </div>
                      </td>
                      <td className="whitespace-nowrap py-3 pl-6 pr-3">
                        <div className="flex justify-end gap-3">
                          <UpdateCuartelero id={cuartelero.id} />
                          <DeleteCuartelero id={cuartelero.id} />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
