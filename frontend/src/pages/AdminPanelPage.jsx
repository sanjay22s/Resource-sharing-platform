import { useEffect, useState } from "react";
import api from "../services/api.js";

const AdminPanelPage = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const load = async () => {
      const response = await api.get("/users");
      setUsers(response.data);
    };
    load();
  }, []);

  const stats = {
    total: users.length,
    admins: users.filter((user) => user.role === "admin").length,
    students: users.filter((user) => user.role === "student").length,
  };

  return (
    <main className="mx-auto max-w-7xl px-6 py-10">
      <section className="glass-card rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-glass">
        <div className="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-violet-300">
              Admin control
            </p>
            <h1 className="mt-3 text-4xl font-semibold text-white">
              Manage campus users
            </h1>
            <p className="mt-4 max-w-2xl text-slate-400">
              View student and admin accounts, inspect roles, and keep the
              resource hub secure.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { label: "Total users", value: stats.total },
              { label: "Admins", value: stats.admins },
              { label: "Students", value: stats.students },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-[1.75rem] bg-slate-900/80 px-5 py-4 text-white ring-1 ring-white/10"
              >
                <p className="text-sm text-slate-400">{item.label}</p>
                <p className="mt-2 text-3xl font-semibold">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-8 glass-card overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/80 shadow-glass">
        <div className="border-b border-white/10 bg-slate-900/80 px-6 py-5">
          <h2 className="text-lg font-semibold text-white">User directory</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm text-slate-300">
            <thead className="bg-slate-950/70 text-slate-400">
              <tr>
                <th className="px-6 py-4">Name</th>
                <th className="px-6 py-4">Email</th>
                <th className="px-6 py-4">Role</th>
                <th className="px-6 py-4">Department</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {users.map((user) => (
                <tr key={user._id} className="hover:bg-white/5">
                  <td className="px-6 py-4 text-white">{user.name}</td>
                  <td className="px-6 py-4">{user.email}</td>
                  <td className="px-6 py-4 capitalize text-slate-300">
                    {user.role}
                  </td>
                  <td className="px-6 py-4">{user.department || "General"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
};

export default AdminPanelPage;
