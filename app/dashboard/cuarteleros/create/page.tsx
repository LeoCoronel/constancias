import Form from '@/app/ui/cuarteleros/create-form';
import Breadcrumbs from '@/app/ui/cuarteleros/breadcrumbs';
import { fetchCuarteleros } from '@/app/lib/data';
 
export default async function Page() {
  const cuarteleros = await fetchCuarteleros();
 
  return (
    <main>
      <Breadcrumbs
        breadcrumbs={[
          { label: 'Cuarteleros', href: '/dashboard/cuarteleros' },
          {
            label: 'Create Cuartelero',
            href: '/dashboard/cuarteleros/create',
            active: true,
          },
        ]}
      />
      <Form />
    </main>
  );
}