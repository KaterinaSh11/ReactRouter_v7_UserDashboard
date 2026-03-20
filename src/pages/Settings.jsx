import { useState } from "react";

export default function Settings() {
  const [name, setName] = useState("Ivan Pertov");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Saved: ${name}`);
  };

  return (
    <div>
      <h2>Settings</h2>
      <form onSubmit={handleSubmit}>
        <input value={name} onChange={(e) => setName(e.target.value)} />
        <button type="submit">Save</button>
      </form>
    </div>
  );
}
