import { Icons } from "@/components/common/icons";

interface SocialInterface {
  name: string;
  username: string;
  icon: any;
  link: string;
}

export const SocialLinks: SocialInterface[] = [
  {
    name: "Github",
    username: "@devoliverluccas",
    icon: Icons.gitHub,
    link: "https://github.com/devoliverluccas",
  },
  {
    name: "LinkedIn",
    username: "Lucas Oliveira",
    icon: Icons.linkedin,
    link: "https://www.linkedin.com/in/lucas-oliveira-34b600298/",
  },
  {
    name: "Gmail",
    username: "lucasferreiradeoliveira.20",
    icon: Icons.gmail,
    link: "mailto:lucasferreiradeoliveira.20@gmail.com",
  },
];
