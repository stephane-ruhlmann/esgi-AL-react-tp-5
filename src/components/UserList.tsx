import { useFetch } from "../hooks/useFetch";
import type { User } from "../types/user";

export function UserList() {
  const { data: users, loadingState } = useFetch<User[]>({
    url: "https://jsonplaceholder.typicode.com/users",
    initialValue: [],
  });

  if (loadingState === "idle") {
    return null;
  }

  if (loadingState === "loading") {
    return <p>Chargement des utilisateurs...</p>;
  }

  if (loadingState === "error") {
    return <p>❌ Erreur lors du chargement des utilisateurs</p>;
  }

  return (
    <div>
      <h2>Utilisateurs ({users.length})</h2>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            <strong>{user.name}</strong> — {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
}
