// import { useContext } from "react";
// import { LanguageContext } from "../context/LanguageContext";

import { useContext } from "react";
import { LanguageContext } from "../context/LanguageContext";

// function Greeting() {

//   const { text } = useContext(LanguageContext);

//   return (
//     <div>
//       <h1>{text.welcome}</h1>
//       <h2>{text.about}</h2>
//       <h3>{text.contact}</h3>
//     </div>
//   );
// }

// export default Greeting;

function Greeting() {
  const { text } = useContext(LanguageContext);
  return (
    <div>
      <h1>{text.welcome}</h1>
      <h2>{text.about}</h2>
      <h3>{text.contact}</h3>
    </div>
  );

}
export default Greeting;