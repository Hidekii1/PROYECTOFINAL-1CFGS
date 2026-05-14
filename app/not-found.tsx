import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center justify-center px-4">
      <div className="text-center">
        <div className="font-display italic text-cobalt text-[12rem] leading-none">404</div>
        <div className="label-mono text-ink/60 mt-4">— RUTA NO ENCONTRADA</div>
        <h1 className="mt-2 font-display text-4xl">Esta nube se ha disipado.</h1>
        <p className="mt-2 text-ink/70">La ruta que buscas no existe. Vuelve a tierra firme.</p>
        <Link href="/" className="btn-ed btn-ed--lime mt-7 inline-flex">← Volver al inicio</Link>
      </div>
    </section>
  );
}
