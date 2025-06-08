import { useEffect, useState } from "react";
import { userService } from "../../services/api";
import { User } from "../../types/types";

export default function AccessControl() {
    const [allUsers, setAllUsers] = useState<User[]>([]);

    // Fetch all users when the component mounts
    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const users = await userService.getAllUsers();
            setAllUsers(users);
        } catch (error) {
            console.error("Error fetching users");
        }
    };

    const toggleBlockStatus = async (userId: string, isBlocked: boolean) => {
        try {
            // Call the backend to toggle block status
            const updatedUser = await userService.updateUserBlockStatus(userId, !isBlocked);
            console.log(updatedUser)
            
            // Update local state to reflect changes
            setAllUsers(prevUsers =>
                prevUsers.map(user =>
                    user.user_id === userId
                        ? { ...user, is_blocked: !isBlocked }
                        : user
                )
            );
        } catch (error) {
            console.error("Error updating block status", error);
        }
    };

    return (
        <div style={{ minHeight: '100vh', background: '#f5f5f5' }}>
            {/* Page Header */}
            <div style={{ background: 'white', borderBottom: '1px solid #ddd', padding: '20px 30px' }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    <h1 style={{ fontSize: '1.5rem', fontWeight: '600', margin: '0 0 5px 0' }}>Access Control</h1>
                    <div style={{ color: '#666', fontSize: '0.9rem' }}>Manage user login permissions</div>
                </div>
            </div>

            {/* Main Content */}
            <main style={{ padding: '30px' }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    
                    {/* Users Table */}
                    <div className="admin-table-container">
                        <div className="admin-table-header">
                            <h3 className="admin-table-title">All Users</h3>
                            <div className="admin-text-sm" style={{ color: '#666' }}>
                                Total users: {allUsers.length}
                            </div>
                        </div>
                        
                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th>Username</th>
                                    <th>User ID</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {allUsers.length === 0 ? (
                                    <tr>
                                        <td colSpan={4} style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
                                            No users found
                                        </td>
                                    </tr>
                                ) : (
                                    allUsers.map(user => (
                                        <tr key={user.user_id}>
                                            <td style={{ fontWeight: '500' }}>{user.username}</td>
                                            <td style={{ color: '#666', fontSize: '0.9rem' }}>{user.user_id}</td>
                                            <td>
                                                <span className={`admin-badge ${user.is_blocked ? 'admin-badge-danger' : 'admin-badge-success'}`}>
                                                    {user.is_blocked ? "Blocked" : "Active"}
                                                </span>
                                            </td>
                                            <td>
                                                <button
                                                    onClick={() => toggleBlockStatus(user.user_id, user.is_blocked)}
                                                    className={`admin-btn admin-btn-sm ${user.is_blocked ? 'admin-btn-secondary' : 'admin-btn-danger'}`}
                                                >
                                                    {user.is_blocked ? "Unblock" : "Block"}
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Summary Stats */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginTop: '20px' }}>
                        <div className="admin-card" style={{ textAlign: 'center', padding: '20px' }}>
                            <div style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '5px' }}>
                                {allUsers.filter(user => !user.is_blocked).length}
                            </div>
                            <div style={{ color: '#28a745', fontSize: '0.9rem' }}>Active Users</div>
                        </div>
                        
                        <div className="admin-card" style={{ textAlign: 'center', padding: '20px' }}>
                            <div style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '5px' }}>
                                {allUsers.filter(user => user.is_blocked).length}
                            </div>
                            <div style={{ color: '#dc3545', fontSize: '0.9rem' }}>Blocked Users</div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}