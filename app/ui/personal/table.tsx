import Image from 'next/image';
import { lusitana } from '@/app/ui/fonts';
import { FormattedPersonalTable } from '@/app/lib/definitions';
import { UpdatePersonal, DeletePersonal } from './buttons';
import { fetchFilteredPersonal } from '@/app/lib/data';

export default async function PersonalTable({
  query,
  currentPage,
}: {
  query: string;
  currentPage: number;
}) {
  const personal = await fetchFilteredPersonal(query, currentPage);
  return (
    <div className="w-full">
      <div className="mt-6 flow-root">
        <div className="overflow-x-auto">
          <div className="inline-block min-w-full align-middle">
            <div className="overflow-hidden rounded-md bg-gray-50 p-2 md:pt-0">
              <div className="md:hidden">
                {personal?.map((person) => (
                  <div
                    key={person.id}
                    className="mb-2 w-full rounded-md bg-white p-4"
                  >
                    <div className="flex items-center justify-between border-b pb-4">
                      <div>
                        <div className="mb-2 flex items-center">
                          <div className="flex items-center gap-3">
                            <Image
                              src={person.image_url || '/images/Operador.png'}
                              className="rounded-full"
                              alt={`${person.name}'s profile picture`}
                              width={28}
                              height={28}
                            />
                            <p>{person.name}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex w-full items-center justify-between pt-4">
                      <div className="flex justify-end gap-2">
                        <UpdatePersonal id={person.id} />
                        <DeletePersonal id={person.id} />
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
                  {personal.map((person) => (
                    <tr key={person.id} className="group">
                      <td className="whitespace-nowrap bg-white py-5 pl-4 pr-3 text-sm text-black group-first-of-type:rounded-md group-last-of-type:rounded-md sm:pl-6">
                        <div className="flex items-center gap-3">
                          <Image
                            src={person.image_url || '/images/Operador.png'}
                            className="rounded-full"
                            alt={`${person.name}'s profile picture`}
                            width={28}
                            height={28}
                          />
                          <p>{person.name}</p>
                        </div>
                      </td>
                      <td className="whitespace-nowrap py-3 pl-6 pr-3">
                        <div className="flex justify-end gap-3">
                          <UpdatePersonal id={person.id} />
                          <DeletePersonal id={person.id} />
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
