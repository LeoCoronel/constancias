import Form from '@/app/ui/personal/edit-form';
import Breadcrumbs from '@/app/ui/personal/breadcrumbs';
import { fetchPersonalById } from '@/app/lib/data';
import { notFound } from 'next/navigation';

export default async function Page(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const id = params.id;
  const personal = await fetchPersonalById(id);

  if (!personal) {
    notFound();
  }
  return (
    <main>
      <Breadcrumbs
        breadcrumbs={[
          { label: 'Cuarteleros', href: '/dashboard/cuarteleros' },
          {
            label: 'Edit Personal',
            href: `/dashboard/personal/${id}/edit`,
            active: true,
          },
        ]}
      />
      <Form personal={personal} />
    </main>
  );
}