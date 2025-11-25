import { auth } from "@/auth";
import { container } from "@/di/container";
import { TYPES } from "@/di/types";
import { IUserRepository } from "@/core/interfaces/IRepositories";
import { UserRole } from "@/core/entities/User";
import { redirect } from "next/navigation";

export default async function AdminPage() {
  const session = await auth();
  if (!session || session.user.role !== UserRole.ADMIN) {
    redirect("/");
  }

  const repo = container.get<IUserRepository>(TYPES.IUserRepository);
  const users = await repo.findAll();

  return (
    <div>
      <h1>Admin Console</h1>
      
      <div style={{ marginTop: '2rem' }}>
        <h2>Users</h2>
        <div className="card">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user.id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div style={{ marginTop: '2rem' }}>
        <h2>Create User</h2>
        <p>To create users, please use the seeding mechanism or implement the form action here.</p>
        {/* Form implementation skipped for brevity, but placeholder provided */}
      </div>
    </div>
  );
}
