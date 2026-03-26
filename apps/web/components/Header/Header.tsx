import Link from "next/link";
import { HeaderIcon } from "../icons/header-icon";
import Nav from "./Nav/Nav";

export default function Header() {
  return (
    <header className="shadow-md bg-white">
      <div className="mx-auto flex w-full max-w-[1216px] items-center justify-between py-3">
        <Link className="flex items-center gap-2" href="/">
          <HeaderIcon />
          <span className="text-xl font-bold text-zinc-900">LabDH</span>
        </Link>
        <Nav />
      </div>
    </header>
  );
}
