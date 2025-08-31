import { FaYoutube, FaFacebook } from "react-icons/fa";
import {
  RxGithubLogo,
  RxInstagramLogo,
} from "react-icons/rx";

export const SKILL_DATA = [
  {
    skill_name: "HTML",
    image: "html.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "CSS",
    image: "css.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "JavaScript",
    image: "js.png",
    width: 65,
    height: 65,
  },
  {
    skill_name: "Tailwind CSS",
    image: "tailwind.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Bootstrap",
    image: "Bootstrap.webp",
    width: 80,
    height: 80,
  },

] as const;



export const FRONTEND_SKILL = [

  {
    skill_name: "Material UI",
    image: "mui.png",
    width: 80,
    height: 80,
  },  {
    skill_name: "React",
    image: "react.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Node.js",
    image: "node.png",
    width: 80,
    height: 80,
  },

] as const;

export const BACKEND_SKILL = [
  {
    skill_name: "MongoDB",
    image: "mongodb.png",
    width: 40,
    height: 40,
  },
] as const;





export const PROJECTS = [
  {
    title: "Time Vault",
    description:
      '',
    image: "/projects/timevault.png",
    link: "https://timevault.site/",
  },
  {
    title: "Rizwan Portfolio",
    description:
      '',
    image: "/projects/rizwan.png",
    link: "https://faridigraphix.netlify.app/",
  },
  {
    title: "MAS IT",
    description:
      '',
    image: "/projects/masit.png",
    link: "https://masit.pk/",
  },
] as const;

export const FOOTER_DATA = [
  {
    title: "Community",
    data: [
      {
        name: "GitHub",
        icon: RxGithubLogo,
        link: "https://github.com/habib0821",
      },
    ],
  },
  {
    title: "Social Media",
    data: [
      {
        name: "Instagram",
        icon: RxInstagramLogo,
        link: "https://www.instagram.com/habib_ahmed821/",
      },
    ],
  },
  {
    title: "About",
    data: [
      {
        name: "Contact Me",
        icon: null,
        link: "https://wa.me/923034588486",
      },
    ],
  },
] as const;

export const NAV_LINKS = [
  {
    title: "About me",
    link: "#about-me",
  },
  {
    title: "Skills",
    link: "#skills",
  },
  {
    title: "Projects",
    link: "#projects",
  },
] as const;

export const LINKS = {
  sourceCode: "https://www.linkedin.com/in/habib-ahmed-068a91239/",
};
