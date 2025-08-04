import { useEffect, useRef, useState } from "react";

function App() {
  const actualText = "Hello React & Tailwind!";
  const [text, setText] = useState<string>("");
  let intervalRef = useRef({
    index: 0,
    direction: 1,
  });

  useEffect(() => {
    // let i = 0;
    // let direction = 1;
    const interval = setInterval(() => {
      if (intervalRef.current.direction == 1) {
        intervalRef.current.index++;
        if (intervalRef.current.index == actualText.length - 1)
          intervalRef.current.direction = -1;
      } else {
        intervalRef.current.index--;
        if (intervalRef.current.index == 0) intervalRef.current.direction = 1;
      }
      setText(() => actualText.slice(0, intervalRef.current.index + 1));
    }, 300);
    // return () => {
    //   if (intervalRef.current) {
    //     return clearInterval(intervalRef.current);
    //   }
    // };
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="flex flex-col items-center gap-8 py-16 max-w-[1280px] mx-auto">
      <h1 className="text-4xl font-bold">{text}</h1>
    </main>
  );
}

export default App;
