"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, type ReactNode } from "react";

type Props = { href: string; end?: boolean; children: ReactNode };

// Équivalent du NavLink de React Router : classe "active" sur le lien courant.
// end : actif seulement si l'adresse est exactement href (comme au TP3 pour "/").
// L'adresse n'est connue qu'à la requête : le <Suspense> affiche d'abord un
// lien simple, puis le lien avec son état actif (la page reste pré-rendue).
export function NavLink(props: Props) {
  return (
    <Suspense fallback={<Link href={props.href}>{props.children}</Link>}>
      <ActiveLink {...props} />
    </Suspense>
  );
}

function ActiveLink({ href, end = false, children }: Props) {
  const pathname = usePathname();
  const active = end ? pathname === href : pathname === href || pathname.startsWith(href + "/");
  return (
    <Link href={href} className={active ? "active" : undefined} aria-current={active ? "page" : undefined}>
      {children}
    </Link>
  );
}
