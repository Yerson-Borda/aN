import type { IconType } from "react-icons";

import { FaGithub, FaLinkedin } from "react-icons/fa6";

interface Social {
  name: string;
  handle: string;
  url: string;
  icon: IconType;
  featured?: boolean;
}

export const SOCIALS = [
  {
    name: "GitHub",
    handle: "Yerson-Borda",
    url: "https://github.com/Yerson-Borda",
    icon: FaGithub,
    featured: true,
  },
  {
    name: "LinkedIn",
    handle: "yerson-borda",
    url: "https://www.linkedin.com/in/yerson-borda/",
    icon: FaLinkedin,
    featured: true,
  },
] satisfies Social[];
