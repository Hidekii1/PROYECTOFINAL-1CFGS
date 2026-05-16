export interface Employee {
	id: string;
	name: string;
	username: string;
	email: string;
	salary: number;
	department: string;
	status: "Activo" | "Baja";
	hireDate: string;
}

export interface Department {
	id: string;
	name: string;
	manager?: string;
	employeeCount?: number;
}

export interface TransactionResult<T = unknown> {
	success: boolean;
	message: string;
	data?: T;
}

export interface LoginCredentials {
	username: string;
	password?: string; // In a real scenario, handle this securely
}

export interface DashboardMetrics {
	totalEmployees: number;
	activeEmployees: number;
	totalDepartments: number;
	averageSalary: number;
}
