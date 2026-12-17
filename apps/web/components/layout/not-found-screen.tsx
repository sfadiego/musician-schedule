import Link from "next/link";
import { buttonVariants } from "@/components/ui/actions/button";
import { MessageScreen } from "./message-screen";

export function NotFoundScreen({ href, label }: { href: string; label: string }) {
  return (
    <>
      <title>No encontramos esta página · Ensamble</title>
      <MessageScreen heading="h1" title="No encontramos esta página" description="Revisa la dirección o vuelve al inicio.">
        <Link href={href} className={buttonVariants({ className: "w-full" })}>
          {label}
        </Link>
      </MessageScreen>
    </>
  );
}
