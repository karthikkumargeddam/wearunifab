import Link from "next/link";
import { cn } from "@/lib/utils";

const links = [
  { label: "All", href: "#" },
  { label: "Bundles", href: "/bundles" },
  { label: "T-Shirts", href: "/tshirts" },
  { label: "Polo Shirts", href: "/polos" },
  { label: "Hoodies", href: "/hoodies" },
  { label: "Jackets", href: "/jackets" },
  { label: "High Visibility", href: "/hi-vis" },
  { label: "By Profession", href: "/profession" },
];

export function MainNav({ orientation = "horizontal" }) {
  return (
    <nav
      className={cn(
        "flex gap-3 text-xs font-medium",
        orientation === "vertical" && "flex-col"
      )}
    >
      {links.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="rounded-sm px-2 py-1 hover:bg-slate-800 hover:text-amber-400"
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
