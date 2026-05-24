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

// ─── TRANSACCIÓN 7: Aumento de Salario ───────────────────────────────────────

export async function aumentoSalario(
	formData: FormData,
): Promise<ResultadoTransaccion> {
	try {
		const id_empleado = Number(formData.get("id_empleado"));
		const nuevo_salario = Number(formData.get("nuevo_salario"));
		const motivo = formData.get("motivo") as string;

		if (!id_empleado || !nuevo_salario || !motivo) {
			return { success: false, message: "Todos los campos son obligatorios." };
		}

		const res = await fetch(`${API_BASE_URL}/transaccion/aumento-salario`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ id_empleado, nuevo_salario, motivo, id_admin: 1 }),
		});

		const json = await res.json();

		if (!res.ok) {
			return { success: false, message: json.mensaje || json.error || "Error al actualizar salario." };
		}

		revalidatePath("/intranet");
		return { success: true, message: json.mensaje };
	} catch (error) {
		console.error("Error en aumentoSalario:", error);
		return { success: false, message: "Error de conexión con el servidor." };
	}
}

// ─── TRANSACCIÓN 8: Inscripción a Curso ──────────────────────────────────────

export async function inscripcionCurso(
	formData: FormData,
): Promise<ResultadoTransaccion> {
	try {
		const id_empleado = Number(formData.get("id_empleado"));
		const id_curso = Number(formData.get("id_curso"));
		const coste_curso = Number(formData.get("coste_curso"));
		const id_departamento = Number(formData.get("id_departamento"));

		if (!id_empleado || !id_curso || !coste_curso || !id_departamento) {
			return { success: false, message: "Todos los campos son obligatorios." };
		}

		const res = await fetch(`${API_BASE_URL}/transaccion/inscripcion-curso`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ id_empleado, id_curso, coste_curso, id_departamento, id_admin: 1 }),
		});

		const json = await res.json();

		if (!res.ok) {
			return { success: false, message: json.mensaje || json.error || "Error en inscripción." };
		}

		revalidatePath("/intranet");
		return { success: true, message: json.mensaje };
	} catch (error) {
		console.error("Error en inscripcionCurso:", error);
		return { success: false, message: "Error de conexión con el servidor." };
	}
}

// ─── TRANSACCIÓN 9: Promoción de Puesto ─────────────────────────────────────

export async function promocionPuesto(
	formData: FormData,
): Promise<ResultadoTransaccion> {
	try {
		const id_empleado = Number(formData.get("id_empleado"));
		const id_nuevo_puesto = Number(formData.get("id_nuevo_puesto"));
		const nuevo_rol_sistema = formData.get("nuevo_rol_sistema") as string;

		if (!id_empleado || !id_nuevo_puesto || !nuevo_rol_sistema) {
			return { success: false, message: "Todos los campos son obligatorios." };
		}

		const res = await fetch(`${API_BASE_URL}/transaccion/promocion`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ id_empleado, id_nuevo_puesto, nuevo_rol_sistema, id_admin: 1 }),
		});

		const json = await res.json();

		if (!res.ok) {
			return { success: false, message: json.mensaje || json.error || "Error en promoción." };
		}

		revalidatePath("/intranet");
		return { success: true, message: json.mensaje };
	} catch (error) {
		console.error("Error en promocionPuesto:", error);
		return { success: false, message: "Error de conexión con el servidor." };
	}
}

// ─── TRANSACCIÓN 10: Cancelar Proyecto ───────────────────────────────────────

export async function cancelarProyecto(
	formData: FormData,
): Promise<ResultadoTransaccion> {
	try {
		const id_proyecto = Number(formData.get("id_proyecto"));
		const id_departamento_responsable = Number(formData.get("id_departamento_responsable"));
		const presupuesto_asignado = Number(formData.get("presupuesto_asignado"));

		if (!id_proyecto || !id_departamento_responsable || !presupuesto_asignado) {
			return { success: false, message: "Todos los campos son obligatorios." };
		}

		const res = await fetch(`${API_BASE_URL}/transaccion/cancelar-proyecto`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ id_proyecto, id_departamento_responsable, presupuesto_asignado, id_admin: 1 }),
		});

		const json = await res.json();

		if (!res.ok) {
			return { success: false, message: json.mensaje || json.error || "Error al cancelar proyecto." };
		}

		revalidatePath("/intranet");
		return { success: true, message: json.mensaje };
	} catch (error) {
		console.error("Error en cancelarProyecto:", error);
		return { success: false, message: "Error de conexión con el servidor." };
	}
}

// ─── TRANSACCIÓN 11: Reactivar Empleado ─────────────────────────────────────

export async function reactivarEmpleado(
	formData: FormData,
): Promise<ResultadoTransaccion> {
	try {
		const id_empleado = Number(formData.get("id_empleado"));

		if (!id_empleado) {
			return { success: false, message: "ID de empleado requerido." };
		}

		const res = await fetch(`${API_BASE_URL}/transaccion/reactivar`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ id_empleado, id_admin: 1 }),
		});

		const json = await res.json();

		if (!res.ok) {
			return { success: false, message: json.mensaje || json.error || "Error al reactivar." };
		}

		revalidatePath("/intranet");
		return { success: true, message: json.mensaje };
	} catch (error) {
		console.error("Error en reactivarEmpleado:", error);
		return { success: false, message: "Error de conexión con el servidor." };
	}
}

// ─── TRANSACCIÓN 12: Asignar Empleado a Proyecto ────────────────────────────

export async function asignarProyecto(
	formData: FormData,
): Promise<ResultadoTransaccion> {
	try {
		const id_empleado = Number(formData.get("id_empleado"));
		const id_proyecto = Number(formData.get("id_proyecto"));
		const rol_proyecto = formData.get("rol_proyecto") as string;

		if (!id_empleado || !id_proyecto || !rol_proyecto) {
			return { success: false, message: "Todos los campos son obligatorios." };
		}

		const res = await fetch(`${API_BASE_URL}/transaccion/asignar-proyecto`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ id_empleado, id_proyecto, rol_proyecto, id_admin: 1 }),
		});

		const json = await res.json();

		if (!res.ok) {
			return { success: false, message: json.mensaje || json.error || "Error al asignar." };
		}

		revalidatePath("/intranet");
		return { success: true, message: json.mensaje };
	} catch (error) {
		console.error("Error en asignarProyecto:", error);
		return { success: false, message: "Error de conexión con el servidor." };
	}
}

// ─── TRANSACCIÓN 13: Abrir Incidencia ────────────────────────────────────────

export async function abrirIncidencia(
	formData: FormData,
): Promise<ResultadoTransaccion> {
	try {
		const id_empleado = Number(formData.get("id_empleado"));
		const id_equipo = Number(formData.get("id_equipo"));
		const descripcion = formData.get("descripcion") as string;
		const prioridad = formData.get("prioridad") as string;

		if (!id_empleado || !id_equipo || !descripcion || !prioridad) {
			return { success: false, message: "Todos los campos son obligatorios." };
		}

		const res = await fetch(`${API_BASE_URL}/transaccion/abrir-incidencia`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ id_empleado, id_equipo, descripcion, prioridad, id_admin: 1 }),
		});

		const json = await res.json();

		if (!res.ok) {
			return { success: false, message: json.mensaje || json.error || "Error al abrir incidencia." };
		}

		revalidatePath("/intranet");
		return { success: true, message: json.mensaje };
	} catch (error) {
		console.error("Error en abrirIncidencia:", error);
		return { success: false, message: "Error de conexión con el servidor." };
	}
}

// ─── TRANSACCIÓN 14: Reabrir Incidencia ──────────────────────────────────────

export async function reabrirIncidencia(
	formData: FormData,
): Promise<ResultadoTransaccion> {
	try {
		const id_incidencia = Number(formData.get("id_incidencia"));
		const motivo_reapertura = formData.get("motivo_reapertura") as string;

		if (!id_incidencia || !motivo_reapertura) {
			return { success: false, message: "Todos los campos son obligatorios." };
		}

		const res = await fetch(`${API_BASE_URL}/transaccion/reabrir-incidencia`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ id_incidencia, motivo_reapertura, id_admin: 1 }),
		});

		const json = await res.json();

		if (!res.ok) {
			return { success: false, message: json.mensaje || json.error || "Error al reabrir incidencia." };
		}

		revalidatePath("/intranet");
		return { success: true, message: json.mensaje };
	} catch (error) {
		console.error("Error en reabrirIncidencia:", error);
		return { success: false, message: "Error de conexión con el servidor." };
	}
}

// ─── Alias de compatibilidad (usado en TerminateForm) ────────────────────────

export const darDeBajaEmpleado = despedirEmpleado;

// ═══════════════════════════════════════════════════════════════════════════════
// BLOQUE D: SEGURIDAD DCL
// ═══════════════════════════════════════════════════════════════════════════════

export async function crearRoles(): Promise<ResultadoTransaccion> {
  try {
    const res = await fetch(`${API_BASE_URL}/seguridad/crear-roles`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
    });
    const json = await res.json();
    if (!res.ok) {
      return { success: false, message: json.mensaje || json.error || "Error al crear roles." };
    }
    return { success: true, message: "Roles y privilegios creados correctamente.", data: json.datos };
  } catch (error) {
    console.error("Error en crearRoles:", error);
    return { success: false, message: "Error de conexión con el servidor." };
  }
}

export async function crearUsuarios(): Promise<ResultadoTransaccion> {
  try {
    const res = await fetch(`${API_BASE_URL}/seguridad/crear-usuarios`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
    });
    const json = await res.json();
    if (!res.ok) {
      return { success: false, message: json.mensaje || json.error || "Error al crear usuarios." };
    }
    return { success: true, message: "Usuarios corporativos creados.", data: json.datos };
  } catch (error) {
    console.error("Error en crearUsuarios:", error);
    return { success: false, message: "Error de conexión con el servidor." };
  }
}

export async function verificarPrivilegios(): Promise<ResultadoTransaccion> {
  try {
    const res = await fetch(`${API_BASE_URL}/seguridad/verificar-privilegios`, { cache: "no-store" });
    const json = await res.json();
    if (!res.ok) {
      return { success: false, message: json.mensaje || "Error al verificar." };
    }
    return { success: true, message: "Privilegios obtenidos.", data: json.datos };
  } catch (error) {
    console.error("Error en verificarPrivilegios:", error);
    return { success: false, message: "Error de conexión con el servidor." };
  }
}

// ═══════════════════════════════════════════════════════════════════════════════
// BLOQUE E: BACKUP, RESTAURACIÓN Y EXPORTACIÓN
// ═══════════════════════════════════════════════════════════════════════════════

export async function realizarBackup(): Promise<ResultadoTransaccion> {
  try {
    const res = await fetch(`${API_BASE_URL}/backup/completo`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
    });
    const json = await res.json();
    if (!res.ok) {
      return { success: false, message: json.mensaje || json.error || "Error en backup." };
    }
    return { success: true, message: "Backup realizado exitosamente.", data: json.datos };
  } catch (error) {
    console.error("Error en realizarBackup:", error);
    return { success: false, message: "Error de conexión con el servidor." };
  }
}

export async function restaurarBD(): Promise<ResultadoTransaccion> {
  try {
    const res = await fetch(`${API_BASE_URL}/backup/restaurar`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
    });
    const json = await res.json();
    if (!res.ok) {
      return { success: false, message: json.mensaje || json.error || "Error en restauración." };
    }
    return { success: true, message: "Base de datos restaurada.", data: json.datos };
  } catch (error) {
    console.error("Error en restaurarBD:", error);
    return { success: false, message: "Error de conexión con el servidor." };
  }
}

export async function listarBackups(): Promise<unknown[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/backup/listar`, { cache: "no-store" });
    const json = await res.json();
    return (json.datos ?? []) as unknown[];
  } catch (error) {
    console.error("Error en listarBackups:", error);
    return [];
  }
}

export async function exportarCSV(tipo: "empleados" | "salarios" | "equipos"): Promise<string> {
  try {
    const mapa = { empleados: "empleados-csv", salarios: "salarios-csv", equipos: "equipos-csv" };
    const res = await fetch(`${API_BASE_URL}/exportar/${mapa[tipo]}`, { cache: "no-store" });
    if (!res.ok) throw new Error("Error al exportar");
    return await res.text();
  } catch (error) {
    console.error("Error en exportarCSV:", error);
    return "";
  }
}

export async function exportarJSON(tipo: "empleados" | "proyectos"): Promise<unknown[]> {
  try {
    const mapa = { empleados: "empleados-json", proyectos: "proyectos-json" };
    const res = await fetch(`${API_BASE_URL}/exportar/${mapa[tipo]}`, { cache: "no-store" });
    const json = await res.json();
    return (json.datos ?? []) as unknown[];
  } catch (error) {
    console.error("Error en exportarJSON:", error);
    return [];
  }
}

// ═══════════════════════════════════════════════════════════════════════════════
// BLOQUE F: CONCURRENCIA Y AISLAMIENTO
// ═══════════════════════════════════════════════════════════════════════════════

export async function obtenerConfigConcurrencia(): Promise<ResultadoTransaccion> {
  try {
    const res = await fetch(`${API_BASE_URL}/concurrencia/configuracion`, { cache: "no-store" });
    const json = await res.json();
    if (!res.ok) {
      return { success: false, message: "Error al obtener configuración." };
    }
    return { success: true, message: "OK", data: json.datos };
  } catch (error) {
    console.error("Error en obtenerConfigConcurrencia:", error);
    return { success: false, message: "Error de conexión con el servidor." };
  }
}

export async function obtenerEstadoBloqueos(): Promise<ResultadoTransaccion> {
  try {
    const res = await fetch(`${API_BASE_URL}/concurrencia/estado-bloqueos`, { cache: "no-store" });
    const json = await res.json();
    if (!res.ok) {
      return { success: false, message: "Error al obtener bloqueos." };
    }
    return { success: true, message: "OK", data: json.datos };
  } catch (error) {
    console.error("Error en obtenerEstadoBloqueos:", error);
    return { success: false, message: "Error de conexión." };
  }
}

export async function demostrarBloqueo(id_empleado: number): Promise<ResultadoTransaccion> {
  try {
    const res = await fetch(`${API_BASE_URL}/concurrencia/demo-bloqueo`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id_empleado }),
    });
    const json = await res.json();
    if (!res.ok) {
      return { success: false, message: json.mensaje || json.error || "Error en demostración." };
    }
    return { success: true, message: "Bloqueo demostrado correctamente.", data: json.datos };
  } catch (error) {
    console.error("Error en demostrarBloqueo:", error);
    return { success: false, message: "Error de conexión." };
  }
}

export async function obtenerInformeConcurrencia(): Promise<ResultadoTransaccion> {
  try {
    const res = await fetch(`${API_BASE_URL}/concurrencia/informe`, { cache: "no-store" });
    const json = await res.json();
    if (!res.ok) {
      return { success: false, message: "Error al obtener informe." };
    }
    return { success: true, message: "OK", data: json.datos };
  } catch (error) {
    console.error("Error en obtenerInformeConcurrencia:", error);
    return { success: false, message: "Error de conexión." };
  }
}
