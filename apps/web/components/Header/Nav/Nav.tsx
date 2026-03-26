import Link from "next/link";
import { NAV_ITEMS } from "../../../constants/nav-item";

export default function Nav() {
  return (
    <nav>
      <ul className="flex items-center gap-4">
        {NAV_ITEMS.map((item) => (
          <li key={item.href}>
            <Link className="group flex items-center gap-2 px-3 py-2" href={item.href}>
              <span className="text-zinc-500 group-hover:text-zinc-900">{item.icon}</span>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
