"use client";

import { inscripcionCurso } from "@/app/actions/intranet";
import GenericTransactionForm from "@/components/intranet/GenericTransactionForm";

export default function InscripcionCursoForm() {
	return (
		<GenericTransactionForm
			title="Inscripción a Curso"
			description="Inscribe a un empleado en un curso formativo. Se descuenta del presupuesto del departamento."
			fields={[
				{ name: "id_empleado", label: "ID Empleado", type: "number", placeholder: "Ej. 5" },
				{ name: "id_curso", label: "ID Curso", type: "number", placeholder: "Ej. 3" },
				{ name: "coste_curso", label: "Coste del Curso (€)", type: "number", placeholder: "Ej. 1500" },
				{ name: "id_departamento", label: "ID Departamento", type: "number", placeholder: "Ej. 2" },
			]}
			action={inscripcionCurso}
			buttonLabel="Inscribir"
			buttonColor="bg-cyan-600 hover:bg-cyan-700 active:bg-cyan-800"
		/>
	);
}
