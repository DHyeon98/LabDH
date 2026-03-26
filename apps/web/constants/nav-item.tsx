import type { ReactNode } from "react";
import {
  AboutIcon,
  HomeIcon,
  PostsIcon,
  TagsIcon,
} from "../components/icons/nav-icons";

type NavItem = {
  label: string;
  href: string;
  icon: ReactNode;
};

export const NAV_ITEMS: NavItem[] = [
  {
    label: "Home",
    href: "/",
    icon: <HomeIcon />,
  },
  {
    label: "Posts",
    href: "/posts",
    icon: <PostsIcon />,
  },
  {
    label: "Tags",
    href: "/tags",
    icon: <TagsIcon />,
  },
  {
    label: "About",
    href: "/about",
    icon: <AboutIcon />,
  },
];