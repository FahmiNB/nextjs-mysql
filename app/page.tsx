"use client";

import { useEffect, useState } from "react";
import {
  fetchUsers,
  createUser,
  updateUser,
  deleteUser,
  fetchAuthUserall,
  createAuthUser,
  updateAuthUser,
  deleteAuthUser
} from "@/services/userService";
import { AuthUser, User } from "@/types/user";

export default function HomePage() {
  const [users, setUsers] = useState<User[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [AuthUsers, setAuthUsers] = useState<AuthUser[]>([]);
  const [authUsername, setAuthUsername] = useState("");
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authRole, setAuthRole] = useState<'admin' | 'user' | ''>("");

  const load = async () => {
    const res = await fetchUsers();
    setUsers(res.data ?? res); // support pagination / non
  };

  const loadAuthUsers = async () => {
    const res = await fetchAuthUserall();
    setAuthUsers(res.data ?? res); // support pagination / non
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
    loadAuthUsers();
  }, []);

  const submit = async () => {
    if (!name || !email) return;

    if (editingId) {
      await updateUser({ id: editingId, name, email } as User);
    } else {
      await createUser({ name, email });
    }

    setName("");
    setEmail("");
    setEditingId(null);
    load();
  };

  const edit = (user: User) => {
    setEditingId(user.id);
    setName(user.name);
    setEmail(user.email);
  };

  const submitAuthUser = async () => {
    if (!authUsername || !authEmail || !authPassword || !authRole) return;

    // Implement create or update logic for auth user here
      // await createAuthUser({ username: authUsername, email: authEmail, password: authPassword, role: authRole });
    if (editingId) {
      await updateAuthUser({ id: editingId, username: authUsername, email: authEmail, password: authPassword, role: authRole } as AuthUser);
    } else {
      await createAuthUser({ username: authUsername, email: authEmail, password: authPassword, role: authRole });
    }  


    setAuthUsername("");
    setAuthEmail("");
    setAuthPassword("");
    setAuthRole("");
    loadAuthUsers();
  };

  const editAuthUser = (authUser: AuthUser) => {
    setEditingId(authUser.id);
    setAuthUsername(authUser.username);
    setAuthEmail(authUser.email);
    setAuthPassword(authUser.password);
    setAuthRole(authUser.role);
  }; 

  return (
    <div>
      <div style={{ padding: 40 }}>
        <h1>User CRUD</h1>

        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <br />

        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <br />

        <button onClick={submit}>{editingId ? "Update" : "Create"}</button>

        <hr />

        <table border={1} cellPadding={8}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>
                  <button onClick={() => edit(u)}>Edit</button>
                  <button onClick={() => deleteUser(u.id).then(load)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div style={{ padding: 40 }}>
        <h1>CRUD auth User</h1>
        <input placeholder="Username" />
        <br />
        <input placeholder="Email" />
        <br />
        <input type="password" placeholder="Password" />
        <br />
        <input type="radio" name="role" value="admin" /> Admin
        <input type="radio" name="role" value="user" /> User
        <br />
        <button onClick={submitAuthUser}>Create Auth User</button>
        <hr />
        <table border={1} cellPadding={8}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Username</th>
              <th>Email</th>
              <th>Role</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {AuthUsers.map((u) => (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.username}</td>
                <td>{u.email}</td>
                <td>{u.role}</td>
                <td>
                  <button onClick={() => editAuthUser(u)}>Edit</button>
                  <button onClick={() => deleteAuthUser(u.id).then(load)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
