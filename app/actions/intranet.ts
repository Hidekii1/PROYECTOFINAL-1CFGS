"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import type {
  Empleado,
  MetricasDashboard,
  ResultadoTransaccion,
} from "@/types/intranet";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api";

// ─── LECTURA: Dashboard ──────────────────────────────────────────────────────

export async function obtenerMetricasDashboard(): Promise<MetricasDashboard | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/dashboard`, { cache: "no-store" });

    if (!res.ok) {
      throw new Error(`Error al obtener métricas: ${res.statusText}`);
    }

    const json = await res.json();
    return json.datos as MetricasDashboard;
  } catch (error) {
    console.error("Error al obtener métricas del dashboard:", error);
    return null;
  }
}

// ─── LECTURA: Empleados ──────────────────────────────────────────────────────

export async function obtenerEmpleados(): Promise<Empleado[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/empleados`, { cache: "no-store" });

    if (!res.ok) {
      throw new Error(`Error al obtener empleados: ${res.statusText}`);
    }

    const json = await res.json();
    return (json.datos ?? []) as Empleado[];
  } catch (error) {
    console.error("Error al obtener empleados:", error);
    return [];
  }
}

// ─── LECTURA: Consultas Avanzadas ────────────────────────────────────────────

export async function obtenerConsultaAvanzada(
  tipo: string,
): Promise<unknown[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/consultas/${tipo}`, {
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error(`Error al ejecutar consulta: ${res.statusText}`);
    }

    const json = await res.json();
    return (json.datos ?? []) as unknown[];
  } catch (error) {
    console.error("Error en consulta avanzada:", error);
    return [];
  }
}

// ─── LECTURA: Login ──────────────────────────────────────────────────────────

export async function iniciarSesion(
  username: string,
  password: string,
): Promise<ResultadoTransaccion> {
  try {
    const res = await fetch(`${API_BASE_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    const json = await res.json();

    if (res.ok && json.exito) {
      const cookieStore = await cookies();
      cookieStore.set("session", JSON.stringify(json.usuario), {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 60 * 60 * 8, // 8 horas
        path: "/",
      });
      return { success: true, message: "Login exitoso", data: json.usuario };
    }
    return {
      success: false,
      message: json.mensaje || "Credenciales inválidas.",
    };
  } catch (error) {
    console.error("Error en iniciarSesion:", error);
    return {
      success: false,
      message:
        "Error de conexión con el servidor. Verifica que el backend esté encendido.",
    };
  }
}

export async function cerrarSesion(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete("session");
}

// ─── TRANSACCIÓN 1: Contratar Empleado ───────────────────────────────────────

export async function contratarEmpleado(
  formData: FormData,
): Promise<ResultadoTransaccion> {
  try {
    const datosEmpleado = {
      nombre: formData.get("nombre"),
      apellidos: formData.get("apellidos"),
      dni: formData.get("dni"),
      email: formData.get("email_corporativo"),
      username: formData.get("username"),
      password_hash: "hash_temporal_generado",
      rol: "EMPLEADO",
      id_departamento: Number(formData.get("id_departamento")),
      id_puesto: Number(formData.get("id_puesto")),
      salario: 25000,
    };

    if (
      !datosEmpleado.nombre ||
      !datosEmpleado.apellidos ||
      !datosEmpleado.dni ||
      !datosEmpleado.email ||
      !datosEmpleado.username ||
      !datosEmpleado.id_departamento ||
      !datosEmpleado.id_puesto
    ) {
      return { success: false, message: "Todos los campos son obligatorios." };
    }

    const res = await fetch(`${API_BASE_URL}/transaccion/contratar`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ datosEmpleado, id_admin: 1 }),
    });

    const json = await res.json();

    if (!res.ok) {
      return {
        success: false,
        message: json.mensaje || json.error || "Error al contratar.",
      };
    }

    revalidatePath("/intranet");
    return {
      success: true,
      message: `Empleado ${datosEmpleado.nombre} ${datosEmpleado.apellidos} contratado exitosamente.`,
    };
  } catch (error) {
    console.error("Error en contratarEmpleado:", error);
    return { success: false, message: "Error de conexión con el servidor." };
  }
}

// ─── TRANSACCIÓN 2: Despedir Empleado ────────────────────────────────────────

export async function despedirEmpleado(
  formData: FormData,
): Promise<ResultadoTransaccion> {
  try {
    const id_empleado = Number(formData.get("id_empleado"));

    if (!id_empleado) {
      return { success: false, message: "ID de empleado requerido." };
    }

    const res = await fetch(`${API_BASE_URL}/transaccion/despedir`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id_empleado, id_admin: 1 }),
    });

    const json = await res.json();

    if (!res.ok) {
      return {
        success: false,
        message: json.mensaje || json.error || "Error al despedir.",
      };
    }

    revalidatePath("/intranet");
    return { success: true, message: json.mensaje };
  } catch (error) {
    console.error("Error en despedirEmpleado:", error);
    return { success: false, message: "Error de conexión con el servidor." };
  }
}

// ─── TRANSACCIÓN 3: Transferir Departamento ──────────────────────────────────

export async function transferirEmpleado(
  formData: FormData,
): Promise<ResultadoTransaccion> {
  try {
    const id_empleado = Number(formData.get("id_empleado"));
    const id_nuevo_departamento = Number(formData.get("id_departamento"));

    if (!id_empleado || !id_nuevo_departamento) {
      return {
        success: false,
        message: "ID de empleado y nuevo departamento requeridos.",
      };
    }

    const res = await fetch(`${API_BASE_URL}/transaccion/transferir`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id_empleado, id_nuevo_departamento, id_admin: 1 }),
    });

    const json = await res.json();

    if (!res.ok) {
      return {
        success: false,
        message: json.mensaje || json.error || "Error al transferir.",
      };
    }

    revalidatePath("/intranet");
    return { success: true, message: json.mensaje };
  } catch (error) {
    console.error("Error en transferirEmpleado:", error);
    return { success: false, message: "Error de conexión con el servidor." };
  }
}

// ─── TRANSACCIÓN 4: Cerrar Proyecto ─────────────────────────────────────────

export async function cerrarProyecto(
  formData: FormData,
): Promise<ResultadoTransaccion> {
  try {
    const id_proyecto = Number(formData.get("id_proyecto"));

    if (!id_proyecto) {
      return { success: false, message: "ID de proyecto requerido." };
    }

    const res = await fetch(`${API_BASE_URL}/transaccion/cerrar-proyecto`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id_proyecto, id_admin: 1 }),
    });

    const json = await res.json();

    if (!res.ok) {
      return {
        success: false,
        message: json.mensaje || json.error || "Error al cerrar proyecto.",
      };
    }

    revalidatePath("/intranet");
    return { success: true, message: json.mensaje };
  } catch (error) {
    console.error("Error en cerrarProyecto:", error);
    return { success: false, message: "Error de conexión con el servidor." };
  }
}

// ─── TRANSACCIÓN 5: Baja Temporal ────────────────────────────────────────────

export async function bajaTemporal(
  formData: FormData,
): Promise<ResultadoTransaccion> {
  try {
    const id_empleado = Number(formData.get("id_empleado"));

    if (!id_empleado) {
      return { success: false, message: "ID de empleado requerido." };
    }

    const res = await fetch(`${API_BASE_URL}/transaccion/baja-temporal`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id_empleado, id_admin: 1 }),
    });

    const json = await res.json();

    if (!res.ok) {
      return {
        success: false,
        message:
          json.mensaje || json.error || "Error al aplicar baja temporal.",
      };
    }

    revalidatePath("/intranet");
    return { success: true, message: json.mensaje };
  } catch (error) {
    console.error("Error en bajaTemporal:", error);
    return { success: false, message: "Error de conexión con el servidor." };
  }
}

// ─── TRANSACCIÓN 6: Sustitución de Hardware ──────────────────────────────────

export async function sustitucionHardware(
  formData: FormData,
): Promise<ResultadoTransaccion> {
  try {
    const id_incidencia = Number(formData.get("id_incidencia"));
    const id_empleado = Number(formData.get("id_empleado"));
    const id_equipo_viejo = Number(formData.get("id_equipo_viejo"));
    const id_equipo_nuevo_stock = Number(formData.get("id_equipo_nuevo_stock"));
    const resolucion = formData.get("resolucion") as string;

    if (
      !id_incidencia ||
      !id_empleado ||
      !id_equipo_viejo ||
      !id_equipo_nuevo_stock ||
      !resolucion
    ) {
      return { success: false, message: "Todos los campos son obligatorios." };
    }

    const res = await fetch(`${API_BASE_URL}/transaccion/sustituir-hardware`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id_incidencia,
        id_empleado,
        id_equipo_viejo,
        id_equipo_nuevo_stock,
        resolucion,
        id_admin: 1,
      }),
    });

    const json = await res.json();

    if (!res.ok) {
      return {
        success: false,
        message: json.mensaje || json.error || "Error al sustituir hardware.",
      };
    }

    revalidatePath("/intranet");
    return { success: true, message: json.mensaje };
  } catch (error) {
    console.error("Error en sustitucionHardware:", error);
    return { success: false, message: "Error de conexión con el servidor." };
  }
}

// ─── Alias de compatibilidad (usado en TerminateForm) ────────────────────────

export const darDeBajaEmpleado = despedirEmpleado;
