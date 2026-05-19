"use client";

import { promocionPuesto } from "@/app/actions/intranet";
import GenericTransactionForm from "@/components/intranet/GenericTransactionForm";

export default function PromocionPuestoForm() {
	return (
		<GenericTransactionForm
			title="Promoción de Puesto"
			description="Promueve a un empleado a un nuevo puesto y actualiza su rol en el sistema."
			fields={[
				{ name: "id_empleado", label: "ID Empleado", type: "number", placeholder: "Ej. 8" },
				{ name: "id_nuevo_puesto", label: "ID Nuevo Puesto", type: "number", placeholder: "Ej. 4" },
				{
					name: "nuevo_rol_sistema", label: "Nuevo Rol Sistema", type: "select",
					options: [
						{ value: "ADMIN", label: "ADMIN" },
						{ value: "RRHH", label: "RRHH" },
						{ value: "SUPERVISOR", label: "SUPERVISOR" },
						{ value: "EMPLEADO_BASE", label: "EMPLEADO_BASE" },
					],
				},
			]}
			action={promocionPuesto}
			buttonLabel="Aplicar Promoción"
			buttonColor="bg-purple-600 hover:bg-purple-700 active:bg-purple-800"
		/>
	);
}
