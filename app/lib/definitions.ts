// This file contains type definitions for your data.
// It describes the shape of the data, and what data type each property should accept.
// For simplicity of teaching, we're manually defining these types.
// However, these types are generated automatically if you're using an ORM such as Prisma.
export type User = {
  id: string;
  name: string;
  email: string;
  password: string;
};

export type Customer = {
  id: string;
  name: string;
  email: string;
  image_url: string;
};

export type Invoice = {
  id: string;
  customer_id: string;
  amount: number;
  date: string;
  // In TypeScript, this is called a string union type.
  // It means that the "status" property can only be one of the two strings: 'pending' or 'paid'.
  status: 'pending' | 'paid';
};

export type Revenue = {
  month: string;
  revenue: number;
};

export type LatestInvoice = {
  id: string;
  name: string;
  image_url: string;
  email: string;
  amount: string;
};

// The database returns a number for amount, but we later format it to a string with the formatCurrency function
export type LatestInvoiceRaw = Omit<LatestInvoice, 'amount'> & {
  amount: number;
};

export type InvoicesTable = {
  id: string;
  customer_id: string;
  name: string;
  email: string;
  image_url: string;
  date: string;
  amount: number;
  status: 'pending' | 'paid';
};

export type CustomersTableType = {
  id: string;
  name: string;
  email: string;
  image_url: string;
  total_invoices: number;
  total_pending: number;
  total_paid: number;
};

export type FormattedCustomersTable = {
  id: string;
  name: string;
  email: string;
  image_url: string;
  total_invoices: number;
  total_pending: string;
  total_paid: string;
};

export type CuartelerosTableType = {
  id: string;
  name: string;
  image_url: string;
};

export type PersonalField = {
  id: string;
  name: string;
  image_url: string;
  cargo: string;
  legajo: string;
  estado: string;
  chofer: string;
  situacion: string;
  servicios: string;
};

export type PersonalTableType = {
  id: string;
  name: string;
  image_url: string;
  cargo: string;
  legajo: string;
  estado: string;
  chofer: string;
  situacion: string;
};

export type FormattedPersonalTable = {
  id: string;
  name: string;
  image_url: string;
  cargo: string;
  legajo: string;
  estado: string;
  chofer: string;
  situacion: string;
  servicios: string;
};

export type FormattedCuartelerosTable = {
  id: string;
  name: string;
  image_url: string;
};


export type CustomerField = {
  id: string;
  name: string;
};

export type CuarteleroField = {
  id: string;
  name: string;
  image_url: string;
};

export type InvoiceForm = {
  id: string;
  customer_id: string;
  amount: number;
  status: 'pending' | 'paid';
};

export type CuarteleroForm = {
  id: string;
  name: string;
  image_url: string;
};

export type PersonalForm = {
  id: string;
  name: string;
  image_url: string;
  cargo: string;
  legajo: string;
  estado: string;
  chofer: boolean;
  situacion: string;
  servicios: string;
};

export const jerarquias = [
  // Grupo A
  { id: "cadete", name: "Cadete", type: "cadete" },
  { id: "bombero", name: "Bombero", type: "bombero" },

  // Grupo B
  { id: "subayudante", name: "Suboficial Subayudante", type: "suboficial" },
  { id: "ayudante", name: "Suboficial Ayudante", type: "suboficial" },
  { id: "ayudante_primera", name: "Suboficial Ayudante de Primera", type: "suboficial" },

  // Grupo C
  { id: "ayudante_principal", name: "Suboficial Ayudante Principal", type: "suboficial" },
  { id: "ayudante_mayor", name: "Suboficial Ayudante Mayor", type: "suboficial" },

  // Grupo D
  { id: "oficial_auxiliar", name: "Oficial Auxiliar", type: "oficial" },
  { id: "oficial_auxiliar_escuadra", name: "Oficial Auxiliar de Escuadra", type: "oficial" },
  { id: "oficial_auxiliar_dotacion", name: "Oficial Auxiliar de Dotación", type: "oficial" },

  { id: "subcomandante", name: "Subcomandante", type: "oficial" },
  { id: "comandante", name: "Comandante", type: "oficial" },
  { id: "comandante_mayor", name: "Comandante Mayor", type: "oficial" },
  { id: "comandante_general", name: "Comandante General", type: "oficial" },
];

export const estados = [
  { id: "activo", name: "Activo" },
  { id: "inactivo", name: "Inactivo" },
  { id: "suspendido", name: "Suspendido" },
];

export const situaciones = [
  { id: "licencia_ordinaria", name: "Licencia Ordinaria" },
  { id: "licencia_extraordinaria", name: "Licencia Extraordinaria" },
  { id: "licencia_medica", name: "Licencia Médica" },
  { id: "castigo", name: "Cumpliendo Castigo" },
];