"use client";

import { aumentoSalario } from "@/app/actions/intranet";
import GenericTransactionForm from "@/components/intranet/GenericTransactionForm";

export default function AumentoSalarioForm() {
	return (
		<GenericTransactionForm
			title="Aumento de Salario"
			description="Actualiza el salario vigente de un empleado y registra el historial."
			fields={[
				{ name: "id_empleado", label: "ID Empleado", type: "number", placeholder: "Ej. 12" },
				{ name: "nuevo_salario", label: "Nuevo Salario Anual (€)", type: "number", placeholder: "Ej. 35000" },
				{ name: "motivo", label: "Motivo del Aumento", type: "textarea", placeholder: "Ej. Promoción por desempeño excepcional" },
			]}
			action={aumentoSalario}
			buttonLabel="Aplicar Aumento"
			buttonColor="bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800"
		/>
	);
}
