"use client";

import { reabrirIncidencia } from "@/app/actions/intranet";
import GenericTransactionForm from "@/components/intranet/GenericTransactionForm";

export default function ReabrirIncidenciaForm() {
	return (
		<GenericTransactionForm
			title="Reabrir Incidencia"
			description="Reabre una incidencia previamente cerrada que no fue resuelta correctamente."
			fields={[
				{ name: "id_incidencia", label: "ID Incidencia", type: "number", placeholder: "Ej. 8" },
				{ name: "motivo_reapertura", label: "Motivo de Reapertura", type: "textarea", placeholder: "Ej. El problema persiste tras la intervención" },
			]}
			action={reabrirIncidencia}
			buttonLabel="Reabrir Incidencia"
			buttonColor="bg-red-600 hover:bg-red-700 active:bg-red-800"
		/>
	);
}
