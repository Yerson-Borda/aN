const BASE_EMAIL_VARIABLES = {
  name: "Yerson Borda",
  firstName: "Yerson",
  lastName: "Borda",
  baseURL: "https://yerson0810.me",
  email: "kira_yerson2407@mail.ru",
};

export const EMAIL_VARIABLES = {
  ...BASE_EMAIL_VARIABLES,

  navigationLinks: [
    {
      title: "Projects",
      desc: "Android, backend, and data projects.",
      href: `${BASE_EMAIL_VARIABLES.baseURL}/projects`,
      cta: "Explore Projects →",
    },
    {
      title: "Blogs",
      desc: "Notes on Android, backend, and system design.",
      href: `${BASE_EMAIL_VARIABLES.baseURL}/blogs`,
      cta: "Read Articles →",
    },
    {
      title: "Resume",
      desc: "Experience, education, and technical skills.",
      href: `${BASE_EMAIL_VARIABLES.baseURL}/resume`,
      cta: "View Resume →",
    },
  ],

  socials: [
    {
      name: "GitHub",
      url: "https://github.com/Yerson-Borda",
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/yerson-borda/",
    },
  ],
};
