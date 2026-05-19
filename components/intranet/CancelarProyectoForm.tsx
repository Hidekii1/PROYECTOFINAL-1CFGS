"use client";

import { cancelarProyecto } from "@/app/actions/intranet";
import GenericTransactionForm from "@/components/intranet/GenericTransactionForm";

export default function CancelarProyectoForm() {
	return (
		<GenericTransactionForm
			title="Cancelar Proyecto"
			description="Cancela un proyecto y devuelve el presupuesto asignado al departamento responsable."
			fields={[
				{ name: "id_proyecto", label: "ID Proyecto", type: "number", placeholder: "Ej. 3" },
				{ name: "id_departamento_responsable", label: "ID Depto. Responsable", type: "number", placeholder: "Ej. 2" },
				{ name: "presupuesto_asignado", label: "Presupuesto a Devolver (€)", type: "number", placeholder: "Ej. 50000" },
			]}
			action={cancelarProyecto}
			buttonLabel="Cancelar Proyecto"
			buttonColor="bg-rose-600 hover:bg-rose-700 active:bg-rose-800"
		/>
	);
}
