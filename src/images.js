// src/images.js

import hero from "./assets/images/Hero.webp";
import about from "./assets/images/about.webp";
import course1 from "./assets/images/card1.png";
import course2 from "./assets/images/card2.png";
import course3 from "./assets/images/card3.png";
import course4 from "./assets/images/card4.jpg";
import course5 from "./assets/images/card5.jpg";
import course6 from "./assets/images/card6.webp";
import leader from "./assets/images/leader.jpg";

import logoPrimary from "./assets/images/logo2.png"; // الشعار الرئيسي
import logoFooter from "./assets/images/logo3.png"; // شعار التذييل

export const images = {
  hero,
  about,
  courses: [course1, course2, course3, course4, course5, course6],
  leader,
  logo: {
    primary: logoPrimary,
    footer: logoFooter,
  },
};
