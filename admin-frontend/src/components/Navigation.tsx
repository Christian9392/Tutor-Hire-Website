import Link from "next/link";
import { useAuth } from "../contexts/AuthContext";

export default function Navigation() {
  const { currentAdmin, logout } = useAuth();

  if (!currentAdmin) return null;

  return (
    <nav>
      <Link href="/dashboard">Dashboard</Link>
      <Link href="/candidate-management">Candidate Management</Link>
      <Link href="/course-management">Course Management</Link>
      <Link href="/lecturer-assignment">Lecturer Assignment</Link>
      <Link href="/reports">Reports</Link>
      <button onClick={logout}>Logout</button>
    </nav>
  );
}
