import Form from '@/app/ui/cuarteleros/edit-form';
import Breadcrumbs from '@/app/ui/cuarteleros/breadcrumbs';
import { fetchCuarteleroById } from '@/app/lib/data';
import { notFound } from 'next/navigation';

export default async function Page(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const id = params.id;
  const cuartelero = await fetchCuarteleroById(id);

  if (!cuartelero) {
    notFound();
  }
  return (
    <main>
      <Breadcrumbs
        breadcrumbs={[
          { label: 'Cuarteleros', href: '/dashboard/cuarteleros' },
          {
            label: 'Edit Cuartelero',
            href: `/dashboard/cuarteleros/${id}/edit`,
            active: true,
          },
        ]}
      />
      <Form cuartelero={cuartelero} />
    </main>
  );
}