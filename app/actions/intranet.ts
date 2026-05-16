"use server";

import { revalidatePath } from "next/cache";
import type {
	DashboardMetrics,
	Employee,
	TransactionResult,
} from "@/types/intranet";

// URL base de tu API de Node.js / Express / Laravel / etc.
// Asegúrate de definir NEXT_PUBLIC_API_URL en tu archivo .env.local
const API_BASE_URL =
	process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api";

export async function loginUser(username: string): Promise<TransactionResult> {
	try {
		// Petición real al backend para iniciar sesión.
		// Nota: En un escenario real deberías pasar también el password.
		const res = await fetch(`${API_BASE_URL}/login`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ username }),
		});

		const data = await res.json();

		if (res.ok) {
			return {
				success: true,
				message: "Login exitoso",
				data: data, // Aquí el backend debe retornar el token o datos del usuario
			};
		} else {
			return {
				success: false,
				message:
					data.message || "Usuario no encontrado o credenciales inválidas",
			};
		}
	} catch (error) {
		console.error("Error en loginUser:", error);
		return {
			success: false,
			message:
				"Error de conexión con el servidor. Verifica que el backend esté encendido.",
		};
	}
}

export async function getDashboardMetrics(): Promise<DashboardMetrics | null> {
	try {
		// Petición real para obtener las métricas
		const res = await fetch(`${API_BASE_URL}/metrics`, { cache: "no-store" });

		if (!res.ok) {
			throw new Error(`Failed to fetch metrics: ${res.statusText}`);
		}

		const data = await res.json();
		return data as DashboardMetrics;
	} catch (error) {
		console.error("Error fetching dashboard metrics:", error);
		return null;
	}
}

export async function getEmployees(query?: string): Promise<Employee[]> {
	try {
		// Petición real para obtener la lista de empleados
		// Si hay 'query', se pasa como parámetro de búsqueda al backend
		const url = query
			? `${API_BASE_URL}/employees?search=${encodeURIComponent(query)}`
			: `${API_BASE_URL}/employees`;

		const res = await fetch(url, { cache: "no-store" });

		if (!res.ok) {
			throw new Error(`Failed to fetch employees: ${res.statusText}`);
		}

		const data = await res.json();
		return data as Employee[];
	} catch (error) {
		console.error("Error fetching employees:", error);
		return [];
	}
}

export async function hireEmployee(
	formData: FormData,
): Promise<TransactionResult> {
	try {
		const employeeData = {
			name: formData.get("name"),
			username: formData.get("username"),
			salary: Number(formData.get("salary")),
			department: formData.get("department"),
		};

		// Validación básica en frontend/servidor intermedio
		if (
			!employeeData.name ||
			!employeeData.username ||
			!employeeData.salary ||
			!employeeData.department
		) {
			return { success: false, message: "Todos los campos son obligatorios" };
		}

		// Petición real POST al backend para crear empleado
		const res = await fetch(`${API_BASE_URL}/employees`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(employeeData),
		});

		const data = await res.json();

		if (!res.ok) {
			return {
				success: false,
				message:
					data.message || "Error al procesar la contratación en el servidor.",
			};
		}

		revalidatePath("/intranet/directory"); // Revalidar todas las rutas de la intranet para actualizar vistas

		return {
			success: true,
			message: `Empleado ${employeeData.name} contratado exitosamente.`,
			data: data,
		};
	} catch (error) {
		console.error("Error en hireEmployee:", error);
		return {
			success: false,
			message: "Error de conexión. Verifica que el backend esté encendido.",
		};
	}
}

export async function transferEmployee(
	formData: FormData,
): Promise<TransactionResult> {
	try {
		const employeeId = formData.get("employeeId");
		const newDepartment = formData.get("newDepartment");

		if (!employeeId || !newDepartment) {
			return {
				success: false,
				message: "ID de empleado y nuevo departamento requeridos",
			};
		}

		// Petición real PUT al backend para transferir (actualizar) empleado
		const res = await fetch(
			`${API_BASE_URL}/employees/${employeeId}/transfer`,
			{
				method: "PUT",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ department: newDepartment }),
			},
		);

		const data = await res.json();

		if (!res.ok) {
			return {
				success: false,
				message: data.message || "Error al transferir el empleado.",
			};
		}

		revalidatePath("/intranet/directory");

		return {
			success: true,
			message: `Empleado transferido al departamento de ${newDepartment} exitosamente.`,
		};
	} catch (error) {
		console.error("Error en transferEmployee:", error);
		return {
			success: false,
			message: "Error de conexión con el servidor backend.",
		};
	}
}

export async function terminateEmployee(
	formData: FormData,
): Promise<TransactionResult> {
	try {
		const employeeId = formData.get("employeeId");

		if (!employeeId) {
			return { success: false, message: "ID de empleado requerido" };
		}

		// Petición real DELETE al backend
		const res = await fetch(`${API_BASE_URL}/employees/${employeeId}`, {
			method: "DELETE",
		});

		const data = await res.json();

		if (!res.ok) {
			return {
				success: false,
				message: data.message || "Error al dar de baja al empleado.",
			};
		}

		revalidatePath("/intranet/directory");

		return { success: true, message: "Empleado dado de baja exitosamente." };
	} catch (error) {
		console.error("Error en terminateEmployee:", error);
		return {
			success: false,
			message: "Error de conexión con el servidor backend.",
		};
	}
}
