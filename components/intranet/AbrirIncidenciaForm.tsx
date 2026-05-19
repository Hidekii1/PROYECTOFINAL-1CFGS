"use client";

import { abrirIncidencia } from "@/app/actions/intranet";
import GenericTransactionForm from "@/components/intranet/GenericTransactionForm";

export default function AbrirIncidenciaForm() {
	return (
		<GenericTransactionForm
			title="Abrir Incidencia"
			description="Registra una nueva incidencia de soporte técnico asociada a un equipo."
			fields={[
				{ name: "id_empleado", label: "ID Empleado Reporta", type: "number", placeholder: "Ej. 10" },
				{ name: "id_equipo", label: "ID Equipo Afectado", type: "number", placeholder: "Ej. 5" },
				{ name: "descripcion", label: "Descripción del Problema", type: "textarea", placeholder: "Ej. El portátil no enciende desde ayer" },
				{
					name: "prioridad", label: "Prioridad", type: "select",
					options: [
						{ value: "BAJA", label: "Baja" },
						{ value: "MEDIA", label: "Media" },
						{ value: "ALTA", label: "Alta" },
						{ value: "CRITICA", label: "Crítica" },
					],
				},
			]}
			action={abrirIncidencia}
			buttonLabel="Abrir Incidencia"
			buttonColor="bg-amber-600 hover:bg-amber-700 active:bg-amber-800"
		/>
	);
}
