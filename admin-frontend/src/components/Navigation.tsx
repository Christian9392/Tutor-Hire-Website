import Link from "next/link";
import { useAuth } from "../contexts/AuthContext";
import { useRouter } from "next/router";

export default function Navigation() {
  const { currentAdmin, logout } = useAuth();
  const router = useRouter();

  if (!currentAdmin) return null;

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  // Get current path to highlight active nav item
  const currentPath = router.pathname;

  return (
    <header className="admin-header" style={{ gridColumn: '1 / -1', borderBottom: '1px solid #ddd' }}>
      {/* Left side - Logo and Navigation */}
      <div className="admin-header-left" style={{ gap: '30px' }}>
        {/* Logo */}
        <div className="admin-logo" style={{ margin: '0', gap: '8px' }}>
          <div className="admin-logo-icon" style={{ width: '30px', height: '30px', fontSize: '1rem' }}>TT</div>
          <div className="admin-logo-text" style={{ fontSize: '1.1rem' }}>Admin</div>
        </div>

        {/* Navigation Links */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
          <Link 
            href="/dashboard" 
            className={`admin-nav-link ${currentPath === '/dashboard' ? 'active' : ''}`}
            style={{ 
              padding: '8px 12px',
              borderRadius: '6px',
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '0.9rem',
              fontWeight: '500',
              color: currentPath === '/dashboard' ? '#1976d2' : '#333',
              backgroundColor: currentPath === '/dashboard' ? '#e3f2fd' : 'transparent'
            }}
          >
            Dashboard
          </Link>

          <Link 
            href="/access-control" 
            className={`admin-nav-link ${currentPath === '/access-control' ? 'active' : ''}`}
            style={{ 
              padding: '8px 12px',
              borderRadius: '6px',
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '0.9rem',
              fontWeight: '500',
              color: currentPath === '/access-control' ? '#1976d2' : '#333',
              backgroundColor: currentPath === '/access-control' ? '#e3f2fd' : 'transparent'
            }}
          >
            Access Control
          </Link>

          <Link 
            href="/course-management" 
            className={`admin-nav-link ${currentPath === '/course-management' ? 'active' : ''}`}
            style={{ 
              padding: '8px 12px',
              borderRadius: '6px',
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '0.9rem',
              fontWeight: '500',
              color: currentPath === '/course-management' ? '#1976d2' : '#333',
              backgroundColor: currentPath === '/course-management' ? '#e3f2fd' : 'transparent'
            }}
          >
            Courses
          </Link>

          <Link 
            href="/lecturer-assignment" 
            className={`admin-nav-link ${currentPath === '/lecturer-assignment' ? 'active' : ''}`}
            style={{ 
              padding: '8px 12px',
              borderRadius: '6px',
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '0.9rem',
              fontWeight: '500',
              color: currentPath === '/lecturer-assignment' ? '#1976d2' : '#333',
              backgroundColor: currentPath === '/lecturer-assignment' ? '#e3f2fd' : 'transparent'
            }}
          >
            Lecturers
          </Link>

          <Link 
            href="/reports" 
            className={`admin-nav-link ${currentPath === '/reports' ? 'active' : ''}`}
            style={{ 
              padding: '8px 12px',
              borderRadius: '6px',
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '0.9rem',
              fontWeight: '500',
              color: currentPath === '/reports' ? '#1976d2' : '#333',
              backgroundColor: currentPath === '/reports' ? '#e3f2fd' : 'transparent'
            }}
          >
            Reports
          </Link>
        </nav>
      </div>

      {/* Right side - User info and Logout */}
      <div className="admin-header-right">
        <span className="admin-text-sm" style={{ color: '#666' }}>
          Welcome, {currentAdmin.user.username}
        </span>
        <button 
          onClick={handleLogout}
          className="admin-btn admin-btn-ghost admin-btn-sm"
          style={{ display: 'flex', alignItems: 'center', gap: '5px' }}
        >
          Logout
        </button>
      </div>
    </header>
  );
}