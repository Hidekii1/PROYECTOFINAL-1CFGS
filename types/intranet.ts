export interface Empleado {
  id_empleado: number;
  dni?: string;
  nombre: string;
  apellidos: string;
  email_corporativo?: string;
  username?: string;
  id_departamento?: number | null;
  id_puesto?: number | null;
  fecha_contratacion?: string;
  estado?: "ACTIVO" | "BAJA_TEMPORAL" | "DESPEDIDO";
  departamento?: string;
  puesto?: string;
}

export interface Departamento {
  id: string;
  nombre: string;
  responsable?: string;
  totalEmpleados?: number;
}

export interface ResultadoTransaccion<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
}

export interface CredencialesLogin {
  username: string;
  password?: string; // En un escenario real, manejar esto de forma segura
}

export interface MetricasDashboard {
  total_empleados: number;
  proyectos_activos: number;
  tickets_abiertos: number;
  equipos_en_reparacion: number;
}
