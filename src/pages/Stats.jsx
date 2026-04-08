import { useLoaderData } from "react-router-dom";
import { useUser } from "../UserContext";
import { useEffect } from "react";

export async function statsLoader() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users/1");
  if (!res.ok) throw new Response("Failed to load stats", { status: 500 });
  return res.json();
}

export default function Stats() {
  const data = useLoaderData();
  const { user, setUser } = useUser();

   useEffect(() => {
    if (!user) {
      setUser({
        name: data.name,
        email: data.email,
      });
    }
  }, [data, user, setUser]);
  
   if (!user) {
    return <p>Loading...</p>;
  }

  return (
    <div>
      <h2>Stats</h2>
      <p>User: {user.name}</p>
      <p>Email: {user.email}</p>
    </div>
  );
}
