import Link from 'next/link';

import NotFoundImage from '@/assets/not-found';
export default function NotFound() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-center">
      <div className="flex">
        <NotFoundImage className="w-[400px]" aria-hidden />
      </div>
      <h1 className="text-xl font-medium">Página não encontrada</h1>
      <p className="font-regular">
        Retorne à página inicial{' '}
        <Link href="/" className="text-primary font-medium underline">
          voltar ao início
        </Link>
      </p>
    </div>
  );
}
