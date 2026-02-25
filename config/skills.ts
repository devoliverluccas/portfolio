import { Icons } from "@/components/common/icons";

export interface skillsInterface {
  name: string;
  description: string;
  rating: number;
  icon: any;
}

export const skillsUnsorted: skillsInterface[] = [
  {
    name: "Node.js",
    description:
      "Construção de APIs robustas e escaláveis no lado do servidor, com foco em performance.",
    rating: 5,
    icon: Icons.nodejs,
  },
  {
    name: "Typescript",
    description:
      "Desenvolvimento com tipagem estática para código mais resiliente e de fácil manutenção.",
    rating: 5,
    icon: Icons.typescript,
  },
  {
    name: "Prisma",
    description:
      "Modelagem de dados e ORM para bancos de dados relacionais com foco em produtividade.",
    rating: 5,
    icon: Icons.prisma,
  },
  {
    name: "Docker",
    description:
      "Containerização de aplicações para facilitar o deploy e garantir consistência entre ambientes.",
    rating: 4,
    icon: Icons.docker,
  },
  {
    name: "Next.js",
    description:
      "Desenvolvimento de aplicações web modernas com SSR, SSG e rotas de API integradas.",
    rating: 5,
    icon: Icons.nextjs,
  },
  {
    name: "React",
    description:
      "Criação de interfaces de usuário dinâmicas e componentes reutilizáveis.",
    rating: 5,
    icon: Icons.react,
  },
  {
    name: "PostgreSQL",
    description:
      "Gerenciamento e otimização de bancos de dados relacionais para aplicações de alta carga.",
    rating: 4,
    icon: Icons.postgresql,
  },
  {
    name: "Redis",
    description:
      "Uso de cache e mensageria para otimizar a performance e escalabilidade do backend.",
    rating: 4,
    icon: Icons.redis,
  },
  {
    name: "Tailwind CSS",
    description:
      "Estilização rápida e eficiente com foco em designs modernos e responsivos.",
    rating: 5,
    icon: Icons.tailwindcss,
  },
  {
    name: "Git",
    description:
      "Controle de versão e colaboração em equipe seguindo as melhores práticas.",
    rating: 5,
    icon: Icons.git,
  },
];

export const skills = skillsUnsorted
  .slice()
  .sort((a, b) => b.rating - a.rating);

export const featuredSkills = skills.slice(0, 8);
