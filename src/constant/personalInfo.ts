interface PersonalInfo {
  name: string;
  firstName: string;
  lastName: string;
  DOB: {
    d: number;
    m: number;
    y: number;
  };
  summary: {
    text: string;
    highlights: string[];
  };

  profile_image: string;
  profile_image_alt: string;
  custom_roles: string[];
  currentProfession: {
    role: string;
    company: string;
    website: string;
  };
  bio: string;
  location: {
    city: string;
    state: string;
    country: string;
  };
  timeZone: {
    offset: number;
    name: string;
  };
  contact_email: string;
}

export const PERSONAL_INFO = {
  name: "Yerson Borda",
  firstName: "Yerson",
  lastName: "Borda",

  DOB: {
    d: 24,
    m: 7,
    y: 2003,
  },

  summary: {
    text: "Software engineer focused on Android, backend, and scalable system design. I build apps and APIs with Kotlin, KMP, Java, Spring Boot, and Python, dig into data with pandas and scikit-learn, and like turning messy manual processes into systems that run themselves.",
    highlights: ["Android, backend, and scalable system design", "Kotlin, KMP, Java, Spring Boot, and Python"],
  },

  profile_image: "/images/profile.png",
  profile_image_alt: "Yerson Borda - Software Engineer",

  custom_roles: ["Mobile Developer", "Data Engineer", "Software Engineer"],

  currentProfession: {
    role: "Master's student",
    company: "HSE University",
    website: "https://www.hse.ru/en/",
  },

  bio: "Stay GOATed.",

  location: {
    city: "Moscow",
    state: "Moscow",
    country: "Russia",
  },
  timeZone: {
    offset: 3,
    name: "Europe/Moscow",
  },

  contact_email: "kira_yerson2407@mail.ru",
} satisfies PersonalInfo;
