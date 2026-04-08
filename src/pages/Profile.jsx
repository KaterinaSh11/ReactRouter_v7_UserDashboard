import { useUser } from "../UserContext";

export default function Profile() {
  const { user } = useUser();

  if (!user) return <p>Loading...</p>;
  
  return (
    <div>
      <h2>Profile</h2>
      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
    </div>
  );
}
