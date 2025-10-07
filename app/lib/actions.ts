"use server";

import { signIn } from "@/auth";
import { AuthError } from "next-auth";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import postgres from "postgres";
import {
  CreateConstancia,
  CreateInvoice,
  UpdateInvoice,
  State,
  StateConstancia,
  StateCuartelero,
  StatePersonal
} from "./schemas";
import { createClient } from "@supabase/supabase-js";
import { randomUUID } from "crypto";
import { CuarteleroField, PersonalField } from "./definitions";
const sql = postgres(process.env.POSTGRES_URL!, { ssl: "require" });

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

// -------------------- CONSTANCIAS --------------------

export async function createConstancia(
  prevState: StateConstancia,
  formData: FormData
) {
  const validatedFields = CreateConstancia.safeParse({
    cuarteleroId: formData.get("cuarteleroId"),
    solicitante: formData.get("solicitante"),
    telefono: formData.get("telefono"),
    dni: formData.get("dni"),
    domicilio: formData.get("domicilio"),
    localidad: formData.get("localidad"),
    damnificado: formData.get("damnificado"),
    dniDamnificado: formData.get("dniDamnificado"),
    lugar: formData.get("lugar"),
    hecho: formData.get("hecho"),
    presentado: formData.get("presentado"),
    poliza: formData.get("poliza") ? String(formData.get("poliza")) : null,
    parte: Number(formData.get("parte")),
    fechaHecho: formData.get("fechaHecho"),
    hora: formData.get("hora"),
    statusConstancia: formData.get("statusConstancia"),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Missing Fields. Failed to Create Constancia",
    };
  }

  const {
    cuarteleroId,
    solicitante,
    telefono,
    dni,
    domicilio,
    localidad,
    damnificado,
    dniDamnificado,
    lugar,
    hecho,
    presentado,
    poliza,
    parte,
    fechaHecho,
    hora,
    statusConstancia,
  } = validatedFields.data;

  try {
    await sql`
      INSERT INTO constancias (
        cuarteleroId, solicitante, telefono, dni, domicilio, localidad, 
        damnificado, dniDamnificado, lugar, hecho, presentado, poliza, 
        parte, fechaHecho, hora, statusConstancia
      )
      VALUES (
        ${cuarteleroId}, ${solicitante}, ${telefono}, ${dni}, ${domicilio}, ${localidad}, 
        ${damnificado}, ${dniDamnificado}, ${lugar}, ${hecho}, ${presentado}, ${poliza}, 
        ${parte}, ${fechaHecho}, ${hora}, ${statusConstancia}
      )
    `;
  } catch (error) {
    console.error(error);
    return {
      message: "Database Error: No se pudo crear la constancia",
    };
  }

  revalidatePath("/dashboard/constancias");
  redirect("/dashboard/constancias");
}

export async function deleteConstancia(id: string) {
  await sql`DELETE FROM constancias WHERE id = ${id}`;
  revalidatePath("/dashboard/constancias");
}

// -------------------- INVOICES --------------------

export async function createInvoice(prevState: State, formData: FormData) {
  const validatedFields = CreateInvoice.safeParse({
    customerId: formData.get("customerId"),
    amount: formData.get("amount"),
    status: formData.get("status"),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Missing Fields. Failed to Create Invoice",
    };
  }

  const { customerId, amount, status } = validatedFields.data;
  const amountInCents = amount * 100;
  const date = new Date().toISOString().split("T")[0];

  try {
    await sql`
      INSERT INTO invoices (customer_id, amount, status, date)
      VALUES (${customerId}, ${amountInCents}, ${status}, ${date})
    `;
  } catch (error) {
    return { message: "Database Error: Failed to Create Invoice" };
  }

  revalidatePath("/dashboard/invoices");
  redirect("/dashboard/invoices");
}

export async function updateInvoice(
  id: string,
  prevState: State,
  formData: FormData
) {
  const validatedFields = UpdateInvoice.safeParse({
    customerId: formData.get("customerId"),
    amount: formData.get("amount"),
    status: formData.get("status"),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Missing Fields. Failed to Update Invoice.",
    };
  }

  const { customerId, amount, status } = validatedFields.data;
  const amountInCents = amount * 100;

  try {
    await sql`
      UPDATE invoices
      SET customer_id = ${customerId}, amount = ${amountInCents}, status = ${status}
      WHERE id = ${id}
    `;
  } catch (error) {
    return { message: "Database Error: Failed to Update Invoice." };
  }

  revalidatePath("/dashboard/invoices");
  redirect("/dashboard/invoices");
}

export async function deleteInvoice(id: string) {
  await sql`DELETE FROM invoices WHERE id = ${id}`;
  revalidatePath("/dashboard/invoices");
}

// -------------------- CUARTELEROS --------------------
export async function createCuartelero(
  prevState: StateCuartelero,
  formData: FormData
) {
  const name = formData.get("name") as string;
  const file = formData.get("url_image") as File | null;

  let imageUrl = "/images/Operador.png"; // default

  if (file && file.size > 0) {
    const fileName = `${randomUUID()}-${file.name}`;

    // Subir al bucket
    const { error } = await supabase.storage
      .from("cuarteleros")
      .upload(fileName, file);

    if (!error) {
      // Obtener URL pública
      const { data } = supabase.storage
        .from("cuarteleros")
        .getPublicUrl(fileName);
      imageUrl = data.publicUrl;
    }
  }

  console.log("DATOS A SUBIR:", { name, imageUrl });

  try {
    await sql`
      INSERT INTO cuarteleros (name, image_url)
      VALUES (${name}, ${imageUrl})
    `;
  } catch (error) {
    return { message: "Database Error: Failed to Create Cuartelero" };
  }

  revalidatePath("/dashboard/cuarteleros");
  redirect("/dashboard/cuarteleros");
}

export async function updateCuartelero(
  idCuartelero: string,
  prevState: StateCuartelero,
  formData: FormData
) {
  const nameCuartelero = formData.get("name") as string;
  const file = formData.get("url_image") as File | null;

  // Obtener Cuartelero actual para sacar la imagen vieja
  let cuarteleroActual: CuarteleroField | undefined;
  try {
    const cuarteleroActualRows = await sql<CuarteleroField[]>`
        SELECT
          id,
          name,
          coalesce(image_url, '/images/Operador.png') as image_url
        FROM cuarteleros
        WHERE id = ${idCuartelero}
      `;
    cuarteleroActual = cuarteleroActualRows[0];
  } catch (error) {
    console.error("Error fetching current cuartelero:", error);
  }

  let imageUrl = cuarteleroActual?.image_url || "/images/Operador.png"; // default

  // Validaciones
  const errors: StateCuartelero["errors"] = {};
  if (!nameCuartelero || nameCuartelero.trim().length === 0) {
    errors.name = ["El nombre es obligatorio"];
  }
  if (file && file.size > 0 && !file.type.startsWith("image/")) {
    errors.image_url = ["El archivo debe ser una imagen válida"];
  }
  if (Object.keys(errors).length > 0) {
    return { message: "Errores en el formulario", errors };
  }

  if (file && file.size > 0) {
    const fileName = `${randomUUID()}-${file.name}`;

    // Subir al bucket
    const { error } = await supabase.storage
      .from("cuarteleros")
      .upload(fileName, file);

    if (!error) {
      // Obtener URL pública
      const { data } = supabase.storage
        .from("cuarteleros")
        .getPublicUrl(fileName);
      // Borrar vieja si no era la default
      if (imageUrl && !imageUrl.includes("/images/Operador.png")) {
        const oldFileName = imageUrl.split("/").pop();
        if (oldFileName) {
          await supabase.storage.from("cuarteleros").remove([oldFileName]);
        }
      }

      imageUrl = data.publicUrl;
    }
  }

  try {
    await sql`
      UPDATE cuarteleros
      SET name = ${nameCuartelero}, image_url = ${imageUrl}
      WHERE id = ${idCuartelero}
    `;
  } catch (error) {
    return {
      message: "Database Error: Failed to Update Cuartelero.",
      errors: {},
    };
  }

  revalidatePath("/dashboard/cuarteleros");
  redirect("/dashboard/cuarteleros");
}

export async function deleteCuartelero(id: string) {
  await sql`DELETE FROM cuarteleros WHERE id = ${id}`;
  revalidatePath("/dashboard/cuarteleros");
}

// -------------------- PERSONAL --------------------
export async function createPersonal(
  prevState: StatePersonal,
  formData: FormData
): Promise<StatePersonal> {
  console.log("FORM DATA:", formData);
  const name = formData.get("name") as string;
  const file = formData.get("url_image") as File | null;
  const estado = formData.get("estado") as string;
  const legajo = formData.get("legajo") as string;
  const cargo = formData.get("cargo") as string;
  const chofer = formData.get("chofer") === "on";
  const situacion = formData.get("situacion") as string;

  let imageUrl = "/images/Operador.png"; // default

  if (file && file.size > 0) {
    const fileName = `${crypto.randomUUID()}-${file.name}`;

    const { error } = await supabase.storage
      .from("personal")
      .upload(fileName, file);

    if (!error) {
      const { data } = supabase.storage
        .from("personal")
        .getPublicUrl(fileName);
      imageUrl = data.publicUrl;
    }
  }

  try {
    await sql`
      INSERT INTO personal (name, image_url, estado, legajo, cargo, chofer, situacion)
      VALUES (${name}, ${imageUrl}, ${estado}, ${legajo}, ${cargo}, ${chofer}, ${situacion})
    `;
  } catch (error) {
    console.log("ERROR EN INSERT PERSONAL:", error);
    return {
      message: "Database Error: Failed to Create Personal",
      errors: {}, // 👈 devolvé aunque sea vacío
    };
  }

  revalidatePath("/dashboard/personal");
  redirect("/dashboard/personal");

  return {
    message: "Personal creado correctamente",
    errors: {},
  };
}

export async function updatePersonal(
  idPersonal: string,
  prevState: StatePersonal,
  formData: FormData
) {
  const namePersonal = formData.get("name") as string;
  const file = formData.get("url_image") as File | null;
  const estado = formData.get("estado") as string;
  const legajo = formData.get("legajo") as string;
  const cargo = formData.get("cargo") as string;
  const chofer = formData.get("chofer") === "on";
  const situacion = formData.get("situacion") as string;
  // Obtener Personal actual para sacar la imagen vieja
  let personalActual: PersonalField | undefined;
  try {
    const personalActualRows = await sql<PersonalField[]>`
        SELECT
          id,
          name,
          estado,
          legajo,
          cargo,
          chofer,
          situacion,
          coalesce(image_url, '/images/Operador.png') as image_url
        FROM personal
        WHERE id = ${idPersonal}
      `;
    personalActual = personalActualRows[0];
  } catch (error) {
    console.error("Error fetching current personal:", error);
  }

  let imageUrl = personalActual?.image_url || "/images/Operador.png"; // default
  console.log("PERSONAL ACTUAL:", personalActual);
  // Validaciones
  const errors: StatePersonal["errors"] = {};
  if (!namePersonal || namePersonal.trim().length === 0) {
    errors.name = ["El nombre es obligatorio"];
  }
  if (!legajo || legajo.trim().length === 0) {
    errors.legajo = ["El legajo es obligatorio"];
  }
  if (!cargo || cargo.trim().length === 0) {
    errors.cargo = ["El cargo es obligatorio"];
  }
  if (chofer !== true && chofer !== false) {
    errors.chofer = ["El chofer debe ser verdadero o falso"];
  }
  if (file && file.size > 0 && !file.type.startsWith("image/")) {
    errors.image_url = ["El archivo debe ser una imagen válida"];
  }
  if (Object.keys(errors).length > 0) {
    return { message: "Errores en el formulario", errors };
  }

  if (file && file.size > 0) {
    const fileName = `${randomUUID()}-${file.name}`;

    // Subir al bucket
    const { error } = await supabase.storage
      .from("personal")
      .upload(fileName, file);

    if (!error) {
      // Obtener URL pública
      const { data } = supabase.storage
        .from("personal")
        .getPublicUrl(fileName);
      // Borrar vieja si no era la default
      if (imageUrl && !imageUrl.includes("/images/Operador.png")) {
        const oldFileName = imageUrl.split("/").pop();
        if (oldFileName) {
          await supabase.storage.from("personal").remove([oldFileName]);
        }
      }

      imageUrl = data.publicUrl;
    }
  }
  console.log("DATOS A ACTUALIZAR:", {
    namePersonal,
    imageUrl,
    estado,
    legajo,
    cargo,
    chofer,
    situacion,
  });
  try {
    await sql`
      UPDATE personal
      SET name = ${namePersonal}, image_url = ${imageUrl}, estado = ${estado}, legajo = ${legajo}, cargo = ${cargo}, chofer = ${chofer}, situacion = ${situacion}
      WHERE id = ${idPersonal}
    `;
  } catch (error) {
    return {
      message: "Database Error: Failed to Update Personal.",
      errors: {},
    };
  }

  revalidatePath("/dashboard/personal");
  redirect("/dashboard/personal");
}

export async function deletePersonal(id: string) {
  await sql`DELETE FROM personal WHERE id = ${id}`;
  revalidatePath("/dashboard/personal");
}


// -------------------- AUTH --------------------

export async function authenticate(
  prevState: string | undefined,
  formData: FormData
) {
  try {
    await signIn("credentials", formData);
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case "CredentialsSignin":
          return "Invalid credentials.";
        default:
          return "Something went wrong.";
      }
    }
    throw error;
  }
}
