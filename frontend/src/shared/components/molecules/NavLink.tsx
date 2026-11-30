"use client";

import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";
import { TextLink } from "@/shared/components/atoms/TextLink";

type NavLinkProps = Omit<
  ComponentProps<typeof TextLink>,
  "active" | "href" //union = |
> & {
  href: string;
};

export function NavLink({ href, ...props }: NavLinkProps) {
  const pathname = usePathname(); //so we used useclient here to get the current path name and then we compare it with the href to determine if the link is active or not.
  const active = href === "/" ? pathname === "/" : pathname.startsWith(href); //startswith is used to check if the pathname starts with the href, this is useful for nested routes. For example, if the href is /about and the pathname is /about/team, it will still be considered active.

  return <TextLink href={href} active={active} {...props} />;
}
