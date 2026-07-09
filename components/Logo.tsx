import Image from 'next/image';
import Link from 'next/link';

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      href="/"
      className="flex items-center gap-3 rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
      aria-label="Community AI home"
    >
      <Image
        src="/logo.png"
        alt="Community AI"
        width={compact ? 44 : 56}
        height={compact ? 44 : 56}
        className="h-11 w-11 rounded-md object-contain sm:h-14 sm:w-14"
        priority
      />
      <span className="font-heading text-lg font-extrabold tracking-tight text-primary sm:text-xl">
        Community AI
      </span>
    </Link>
  );
}
