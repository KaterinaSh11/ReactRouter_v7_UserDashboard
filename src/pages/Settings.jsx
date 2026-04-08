import { useState, useEffect } from "react";
import { useUser } from "../UserContext";

export default function Settings() {
  const { user, setUser } = useUser();
  const [name, setName] = useState("");

  useEffect(() => {
    if (user) {
      setName(user.name);
    }
  }, [user]);

  if (!user) {
    return <p>Loading...</p>;
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    setUser({
      ...user,
      name,
    });
  };

  return (
    <div>
      <h2>Settings</h2>

      <form onSubmit={handleSubmit}>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button type="submit">Save</button>
      </form>
    </div>
  );
}
