
import { useState, useEffect } from "react";

function NoteBox() {
  const [text, setText] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    if (text === "") {
      setStatus("");
      return;
    }

    setStatus("Typing...");

    const timer = setTimeout(() => {
      setStatus("Saved ✓");
    }, 1000);

    return () => clearTimeout(timer);
  }, [text]);

  return (
    <div>
      <h2>My Notes</h2>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write your notes..."
      />

      <p>{text.length} characters</p>
      <p>{status}</p>
    </div>
  );
}

export default NoteBox;
