import ThemeBtn from "./components/ThemeBtn";
import Card from "./components/Card";
import { useEffect, useState } from "react";
import { ThemeProvider } from "./context/Theme";

function App() {
  const [defaultMode, setDefaultMode] = useState("light");

  function darkMode() {
    setDefaultMode("dark");
  }

  function lightMode() {
    setDefaultMode("light");
  }

  useEffect(() => {
    document.querySelector("html").classList.remove("dark", "light");
    document.querySelector("html").classList.add(defaultMode);
  }, [defaultMode]);

  return (
    <ThemeProvider value={{ defaultMode, darkMode, lightMode }}>
      <div className="flex flex-wrap min-h-screen items-center">
        <div className="w-full">
          <div className="w-full max-w-sm mx-auto flex justify-end mb-4">
            <ThemeBtn />
          </div>

          <div className="w-full max-w-sm mx-auto">
            <Card />
          </div>
        </div>
      </div>
    </ThemeProvider>
  );
}

export default App;
