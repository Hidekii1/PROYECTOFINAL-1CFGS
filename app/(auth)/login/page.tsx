"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { loginUser } from "@/app/actions/intranet";

export default function LoginClient() {
	const [username, setUsername] = useState("");
	const [password, setPassword] = useState("");
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const router = useRouter();

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setIsLoading(true);
		setError(null);

		try {
			const result = await loginUser(username); // En un caso real, pasarías username y password

			if (result.success) {
				// Redirigir al dashboard en caso de éxito
				router.push("/intranet/dashboard");
			} else {
				setError(result.message);
			}
		} catch (err) {
			setError("Ocurrió un error inesperado. Por favor, intenta de nuevo.");
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<div className="min-h-screen bg-paper flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans">
			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5, ease: "easeOut" }}
				className="sm:mx-auto sm:w-full sm:max-w-md"
			>
				<Link
					href="/"
					className="flex justify-center items-center gap-2 mb-8 hover:opacity-80 transition-opacity"
				>
					<div className="relative flex h-8 w-8 items-center justify-center bg-ink text-lime">
						<svg
							viewBox="0 0 24 24"
							width="16"
							height="16"
							fill="none"
							stroke="currentColor"
							strokeWidth="2.4"
							strokeLinecap="round"
							strokeLinejoin="round"
						>
							<path d="M17 19h-9a4 4 0 1 1 .6-7.96A6 6 0 0 1 20 13a4 4 0 0 1-3 6Z" />
						</svg>
					</div>
					<div className="flex flex-col leading-none">
						<span className="font-display text-2xl tracking-tight text-ink">
							Cloudium Labs
						</span>
					</div>
				</Link>
				<h2 className="mt-6 text-center text-2xl font-bold leading-9 tracking-tight text-ink font-display">
					Acceso a la Intranet Corporativa
				</h2>
			</motion.div>

			<motion.div
				initial={{ opacity: 0, scale: 0.95 }}
				animate={{ opacity: 1, scale: 1 }}
				transition={{ duration: 0.4, delay: 0.1 }}
				className="mt-10 sm:mx-auto sm:w-full sm:max-w-[480px]"
			>
				<div className="bg-paper px-6 py-12 shadow-sm sm:px-12 border border-ink/20 relative">
					{/* Corner marks to match branding */}
					<div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-ink" />
					<div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-ink" />
					<div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-ink" />
					<div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-ink" />

					{error && (
						<motion.div
							initial={{ opacity: 0, height: 0 }}
							animate={{ opacity: 1, height: "auto" }}
							className="bg-red-50 text-red-600 p-3 mb-6 text-sm text-center font-medium border border-red-200"
						>
							{error}
						</motion.div>
					)}

					<form onSubmit={handleSubmit} className="space-y-6">
						<div>
							<label
								htmlFor="username"
								className="block text-sm font-medium leading-6 text-ink label-mono"
							>
								Usuario / Email corporativo
							</label>
							<div className="mt-2">
								<input
									id="username"
									name="username"
									type="text"
									required
									value={username}
									onChange={(e) => setUsername(e.target.value)}
									className="block w-full border-0 py-2.5 px-3 text-ink shadow-sm ring-1 ring-inset ring-ink/30 bg-transparent placeholder:text-ink/40 focus:ring-2 focus:ring-inset focus:ring-cobalt sm:text-sm sm:leading-6 transition-all outline-none"
								/>
							</div>
						</div>

						<div>
							<label
								htmlFor="password"
								className="block text-sm font-medium leading-6 text-ink label-mono"
							>
								Contraseña
							</label>
							<div className="mt-2">
								<input
									id="password"
									name="password"
									type="password"
									autoComplete="current-password"
									required
									value={password}
									onChange={(e) => setPassword(e.target.value)}
									className="block w-full border-0 py-2.5 px-3 text-ink shadow-sm ring-1 ring-inset ring-ink/30 bg-transparent placeholder:text-ink/40 focus:ring-2 focus:ring-inset focus:ring-cobalt sm:text-sm sm:leading-6 transition-all outline-none"
								/>
							</div>
						</div>

						<div className="flex items-center justify-between">
							<div className="text-sm leading-6 w-full text-right">
								<a
									href="#"
									className="font-medium text-ink/60 hover:text-cobalt transition-colors label-mono text-xs"
								>
									¿Olvidaste tu contraseña?
								</a>
							</div>
						</div>

						<div className="pt-2">
							<motion.button
								whileHover={{ scale: 1.01 }}
								whileTap={{ scale: 0.98 }}
								disabled={isLoading}
								type="submit"
								className="btn-ed btn-ed--lime w-full justify-center flex items-center"
							>
								{isLoading ? (
									<svg
										className="animate-spin -ml-1 mr-2 h-4 w-4 text-ink"
										xmlns="http://www.w3.org/2000/svg"
										fill="none"
										viewBox="0 0 24 24"
									>
										<circle
											className="opacity-25"
											cx="12"
											cy="12"
											r="10"
											stroke="currentColor"
											strokeWidth="4"
										></circle>
										<path
											className="opacity-75"
											fill="currentColor"
											d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
										></path>
									</svg>
								) : null}
								{isLoading ? "[ Iniciando sesión... ]" : "[ Iniciar Sesión ]"}
							</motion.button>
						</div>
					</form>
				</div>

				<p className="mt-8 text-center text-xs text-ink/50 label-mono">
					Solo para personal autorizado. CLOUD-AUTH-SYS
				</p>
			</motion.div>
		</div>
	);
}
