import { Logo } from "@/components/ui/Logo";

export function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-white py-12 dark:border-gray-800 dark:bg-gray-950">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 text-center">
        <Logo />
        <p className="max-w-xl text-sm text-ink-soft dark:text-gray-400">
          ColRed Seguros es una agencia digital de seguros. El SOAT es expedido por compañías
          aseguradoras autorizadas y vigiladas por la Superintendencia Financiera de Colombia.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-medium text-ink-soft dark:text-gray-400">
          <a href="#" className="transition-colors hover:text-brand">
            Términos y condiciones
          </a>
          <a href="#" className="transition-colors hover:text-brand">
            Política de privacidad
          </a>
          <a href="#" className="transition-colors hover:text-brand">
            Contacto
          </a>
        </div>
        <p className="text-xs text-gray-400">
          © {new Date().getFullYear()} ColRed Seguros. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
