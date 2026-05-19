"use client";

import { reactivarEmpleado } from "@/app/actions/intranet";
import GenericTransactionForm from "@/components/intranet/GenericTransactionForm";

export default function ReactivarEmpleadoForm() {
	return (
		<GenericTransactionForm
			title="Reactivar Empleado"
			description="Reactiva un empleado tras una baja temporal. Desbloquea su cuenta de acceso."
			fields={[
				{ name: "id_empleado", label: "ID Empleado", type: "number", placeholder: "Ej. 15" },
			]}
			action={reactivarEmpleado}
			buttonLabel="Reactivar Empleado"
			buttonColor="bg-teal-600 hover:bg-teal-700 active:bg-teal-800"
		/>
	);
}
