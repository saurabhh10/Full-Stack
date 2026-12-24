
import { useState } from "react";

const App = () => {

  const [text, setText] = useState("");

  function taketext(e) {
    setText(e.target.value);
  }

  return (
    <>
      <div>APP</div>

      <input
        type="text"
        name="sometext"
        id="someText"
        className="border"
        onChange={taketext}
      />

      <p>{text}</p>
    </>
  );
};

export default App;
