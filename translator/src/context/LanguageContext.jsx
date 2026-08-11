// import { createContext, useState } from "react";

import { Children, createContext, useState } from "react";

// export const LanguageContext = createContext();

// export const LanguageProvider = ({ children }) => {

//   const [language, setLanguage] = useState("en");

//   const translations = {
//     en: {
//       welcome: "Welcome",
//       about: "About Us",
//       contact: "Contact",
//       footer: "Thank You"
//     },

//     hi: {
//       welcome: "स्वागत है",
//       about: "हमारे बारे में",
//       contact: "संपर्क करें",
//       footer: "धन्यवाद"
//     },

//     mr: {
//       welcome: "स्वागत",
//       about: "आमच्याबद्दल",
//       contact: "संपर्क",
//       footer: "धन्यवाद"
//     }
//   };

//   return (
//     <LanguageContext.Provider
//       value={{
//         language,
//         setLanguage,
//         text: translations[language]
//       }}
//     >
//       {children}
//     </LanguageContext.Provider>
//   );
// };

export const LanguageContext = createContext();
export const LanguageProvider = ({ Children }) => {
const [language, setLanguage] = useState("hi");

const translations = {
  en:{
    welcome: "Welcome",
    about: "About Us",
    contact: "Contact"

  },
  hi:{
    welcome:"स्वागत है",
    about: "हमारे बारे में",
    contact: "संपर्क करें"
  },
  mr:{
     welcome: "स्वागत",
     about: "आमच्याबद्दल",
     contact: "संपर्क"
  }
};
return (
  <LanguageContext.Provider
  value={{
    language,
    setLanguage,
    text:translations[language]
  }}
  >
    { Children }
  </LanguageContext.Provider>
);

};