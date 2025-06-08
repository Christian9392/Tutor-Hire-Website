import { useAuth } from "../contexts/AuthContext";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function Dashboard() {
    const { currentAdmin, logout } = useAuth();
    const router = useRouter();

    // Redirect user if they are not logged in
    useEffect(() => {
        if (!currentAdmin) {
            router.push("/");
        }
    }, [currentAdmin]);

    if (!currentAdmin) {
        return null;
    }

    return (
        <div style={{ minHeight: '100vh', background: '#f5f5f5' }}>
            {/* Page Header */}
            <div style={{ background: 'white', borderBottom: '1px solid #ddd', padding: '20px 30px' }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <h1 style={{ fontSize: '1.5rem', fontWeight: '600', margin: '0 0 5px 0' }}>Dashboard</h1>
                            <div style={{ color: '#666', fontSize: '0.9rem' }}>Home / Dashboard</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <main style={{ padding: '30px' }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    {/* Page Header */}
                    <div className="admin-page-header">
                        <h1 className="admin-page-title">Welcome back, {currentAdmin.user.username}!</h1>
                    </div>
                    {/* Quick Actions */}
                    <div className="admin-card">
                        <div className="admin-card-header">
                            <h3 className="admin-card-title">Quick Actions</h3>
                        </div>
                        <div className="admin-card-body">
                            <div className="admin-flex admin-gap-2" style={{ flexWrap: 'wrap' }}>
                                <button
                                    onClick={() => router.push("/access-control")}
                                    className="admin-btn admin-btn-secondary"
                                >
                                    Access Control
                                </button>
                                <button
                                    onClick={() => router.push("/course-management")}
                                    className="admin-btn admin-btn-outline"
                                >
                                    Manage Courses
                                </button>
                                <button
                                    onClick={() => router.push("/lecturer-assignment")}
                                    className="admin-btn admin-btn-outline"
                                >
                                    Assign Lecturers
                                </button>
                                <button
                                    onClick={() => router.push("/reports")}
                                    className="admin-btn admin-btn-outline"
                                >
                                    View Reports
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}