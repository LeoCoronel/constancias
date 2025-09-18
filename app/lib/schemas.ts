import { parse, isValid } from "date-fns";
import { z } from "zod";

const zDateFromString = z
  .string()
  .refine((val) => {
    const parsed = parse(val, "dd/MM/yyyy", new Date());
    return isValid(parsed);
  }, { message: "La fecha debe estar en formato dd/MM/yyyy" })
  .transform((val) => parse(val, "dd/MM/yyyy", new Date()));

export type StateConstancia = {
  errors?: {
    cuarteleroId?: string[];
    solicitante?: string[];
    telefono?: string[];
    dni?: string[];
    domicilio?: string[];
    localidad?: string[];
    damnificado?: string[];
    dniDamnificado?: string[];
    lugar?: string[];
    hecho?: string[];
    presentado?: string[];
    poliza?: string[];
    parte?: string[];
    fechaHecho?: string[];
    hora?: string[];
    statusConstancia?: string[];
  };
  message?: string | null;
};

export type State = {
  errors?: {
    customerId?: string[];
    amount?: string[];
    status?: string[];
  };
  message?: string | null;
};

export type StateCuartelero = {
  errors?: {
    name?: string[];
    image_url?: string[];
  };
  message?: string | null;
}

export type StatePersonal = {
  errors?: {
    name?: string[];
    image_url?: string[];
    estado?: string[];
    legajo?: string[];
    cargo?: string[];
    chofer?: string[];
    situacion?: string[];
    servicios?: string[];
  };
  message?: string | null;
}

export const dateRegex =
  /^(0?[1-9]|[12][0-9]|3[01])\/(0?[1-9]|1[0-2])\/\d{4}$/;

// -------------------- CONSTANCIAS --------------------
export const ConstanciaSchema = z.object({
  id: z.string().uuid(),
  cuarteleroId: z.string({
    invalid_type_error: "Por favor seleccione un cuartelero.",
  }),
  solicitante: z.string(),
  telefono: z.string(),
  dni: z.string().regex(/^\d{7,8}$/, "DNI inválido"),
  domicilio: z.string(),
  localidad: z.string(),
  damnificado: z.string(),
  dniDamnificado: z.string().regex(/^\d{7,8}$/, "DNI inválido"),
  lugar: z.string(),
  hecho: z.string(),
  presentado: z.string(),
  poliza: z.string().nullable().optional(),
  parte: z.number().int().positive(),
  fechaHecho: z
    .string()
    .regex(dateRegex, "Formato de fecha inválido (dd/mm/aaaa)"),
  hora: z.string(),
  statusConstancia: z.enum([
    "pendiente",
    "firmada",
    "rehacer",
    "entregada",
  ]),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const CreateConstancia = ConstanciaSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

// -------------------- INVOICES --------------------

export const FormSchema = z.object({
  id: z.string(),
  customerId: z.string({
    invalid_type_error: "Please select a customer.",
  }),
  amount: z.coerce
    .number()
    .gt(0, { message: "Please enter an amount greater than $0." }),
  status: z.enum(["pending", "paid"], {
    invalid_type_error: "Please select an invoice status.",
  }),
  date: z.string(),
});

export const CreateInvoice = FormSchema.omit({ id: true, date: true });
export const UpdateInvoice = FormSchema.omit({ id: true, date: true });

// -------------------- CUARTELEROS --------------------
export const CuarteleroSchema = z.object({
  id: z.string(),
  name: z.string().min(2).max(100),
  image_url: z.string().url().optional(),
});

export const CreateCuartelero = CuarteleroSchema.omit({ id: true });
export const UpdateCuartelero = CuarteleroSchema.omit({ id: true });

// -------------------- SERVICIOS --------------------
export const ServicioSchema = z.object({
  id: z.string(), // identificador único
  numeroHistorico: z.string().optional(), // número histórico si lo usan
  fecha: zDateFromString, // fecha del servicio

  categoria: z.enum([
    "VEHICULAR",
    "VIVIENDA / CASILLA",
    "COMERCIO/DEPOSITO",
    "EDIFICIO PUBLICO",
    "ARBOL/POSTE/QMA.CDA",
    "PIQUETE / VOLQUETES",
    "TRANSF. / ELECTRICO",
    "BASURA / VARIOS",
    "ESCAPE",
    "CAMPO",
    "PASTIZAL",
    "CAÑAVERAL",
    "AUX. PERS - ANILLO",
    "RTE.PERSONA ALTURA",
    "RTE.PERSONA-PROFUND",
    "RTE.ANIMAL - ALTURA",
    "RTE.ANIMAL-PROFUND",
    "ACC. VEHICULAR",
    "ACC. FERROVIARIO",
    "SUMINISTRO",
    "INSTRUCCIÓN/ASPIRANTES",
    "CATEGORÍA (1RA)",
    "CATEGORÍA (3RA)",
    "CATEGORÍA (4TA)",
    "CEPRO/JORNADA/OTRA",
    "CAPAC.3ROS/JARDIN/RCP",
    "COOP. SAME/PPBA/DRIZAS",
    "FALSA ALARMA/ NO TRABAJA",
    "EJERCICIO K9",
    "COOP.OTRO INOBV-(F.J)",
    "PREVENCION",
    "DESCENSO AERONAVE",
    "TRASLADO",
    "JURID.PROPIA",
    "FUERA JURID.",
    "COMISION/REUNION",
    "CEREM. JURID.PROPIA",
    "CEREM. FUERA JURID.",
    "REPRESENTACION",
    "MATERIALES PELIGROSOS",
  ]),

  aCargo: z
  .string()
  .regex(/^\d+\/\d+$/, {
    message: "El ID debe tener el formato número/número (ej: 123/123)",
  }),

  estado: z.enum(["0 - FALTANTE", "1 - CERRADO", "3 - PERSONAL", "4 - CAPACITACION"]),
  firma: z.enum(["FIRMAR", "ARCHIVO"]),

  impreso: zDateFromString.optional(), // fecha de impresión (si existe)

  mesArchivo: z.number().min(1).max(12), // mes como número
  gib: z.string().optional(), // código o referencia de archivo
});

// -------------------- PERSONAL --------------------
export const PersonalSchema = z.object({
  id: z.string(),
  nombre: z.string().min(2).max(100),
  image_url: z.string().url().optional(),

  estado: z.enum(["activo", "baja", "reserva"], {
    invalid_type_error: "Por favor seleccione un estado.",
  }),

  legajo: z.string().min(1, { message: "Legajo es requerido." }),
  cargo: z.string().min(1, { message: "Cargo es requerido." }),

  // indica si es chofer o no
  chofer: z.boolean().default(false),

  // situación administrativa
  situacion: z
    .enum([
      "licencia_ordinaria",
      "licencia_extraordinaria",
      "licencia_medica",
      "suspendido",
    ])
    .nullable().optional(),
  servicios: z.array(ServicioSchema).optional(),
});

export const CreatePersonal = PersonalSchema.omit({ id: true });
export const UpdatePersonal = PersonalSchema.omit({ id: true });