"use client";

import { asignarProyecto } from "@/app/actions/intranet";
import GenericTransactionForm from "@/components/intranet/GenericTransactionForm";

export default function AsignarProyectoForm() {
	return (
		<GenericTransactionForm
			title="Asignar Empleado a Proyecto"
			description="Asigna un empleado disponible a un proyecto activo con un rol específico."
			fields={[
				{ name: "id_empleado", label: "ID Empleado", type: "number", placeholder: "Ej. 7" },
				{ name: "id_proyecto", label: "ID Proyecto", type: "number", placeholder: "Ej. 2" },
				{ name: "rol_proyecto", label: "Rol en Proyecto", type: "text", placeholder: "Ej. Desarrollador Backend" },
			]}
			action={asignarProyecto}
			buttonLabel="Asignar a Proyecto"
			buttonColor="bg-sky-600 hover:bg-sky-700 active:bg-sky-800"
		/>
	);
}
