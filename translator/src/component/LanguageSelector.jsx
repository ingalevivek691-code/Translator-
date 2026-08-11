import { useContext } from "react";
import { LanguageContext } from "../context/LanguageContext";

function LanguageSelector() {
  const { language, setLanguage } = useContext(LanguageContext);

  return (
    <div>
      <h2>Select Language</h2>

      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
      >
        <option value="en">English</option>
        <option value="hi">Hindi</option>
        <option value="mr">Marathi</option>
      </select>
    </div>
  );
}

export default LanguageSelector;

// function LanguageSelector() {
//   const
// }