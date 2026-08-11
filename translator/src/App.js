import { LanguageProvider } from "./context/LanguageContext";
import Greetings from "./component/Greetings";
import LanguageSelector from "./component/LanguageSelector";

function App() {
  return (
    <LanguageProvider>
      <LanguageSelector />
      <Greetings />
    </LanguageProvider>
  );
}

export default App;