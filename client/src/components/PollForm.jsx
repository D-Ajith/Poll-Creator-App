import { useState } from "react";
import axios from "axios";

export default function PollForm({ refreshPolls }) {
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState(["", ""]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/polls", { question, options });
    setQuestion("");
    setOptions(["", ""]);
    refreshPolls();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        placeholder="Poll question"
        required
      />
      {options.map((opt, i) => (
        <input
          key={i}
          value={opt}
          onChange={(e) => {
            const newOptions = [...options];
            newOptions[i] = e.target.value;
            setOptions(newOptions);
          }}
          placeholder={`Option ${i + 1}`}
          required
        />
      ))}
      <button type="button" onClick={() => setOptions([...options, ""])}>+ Add Option</button>
      <button type="submit">Create Poll</button>
    </form>
  );
}
