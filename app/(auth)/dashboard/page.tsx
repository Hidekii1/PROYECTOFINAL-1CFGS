import { obtenerMetricasDashboard } from "@/app/actions/intranet";
import DashboardClient from "@/components/intranet/DashboardClient";

export const metadata = {
	title: "Dashboard | Cloudium Labs",
	description: "Panel General de la Intranet Corporativa.",
};

export default async function DashboardPage() {
	// Fetch inicial de métricas desde el servidor
	const metrics = await obtenerMetricasDashboard();

	return <DashboardClient metrics={metrics} />;
}
