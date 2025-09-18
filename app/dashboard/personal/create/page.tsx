import Form from '@/app/ui/personal/create-form';
import Breadcrumbs from '@/app/ui/personal/breadcrumbs';
import { fetchPersonal } from '@/app/lib/data';
 
export default async function Page() {
  const personal = await fetchPersonal();

  return (
    <main>
      <Breadcrumbs
        breadcrumbs={[
          { label: 'Personal', href: '/dashboard/personal' },
          {
            label: 'Create Personal',
            href: '/dashboard/personal/create',
            active: true,
          },
        ]}
      />
      <Form />
    </main>
  );
}