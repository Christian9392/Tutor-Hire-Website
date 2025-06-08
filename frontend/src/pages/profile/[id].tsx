import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/router";
import userService from "@/services/userService";
import { ProfileData } from "@/types/user";
import { useAuth } from "../../context/AuthContext";
import Section from "@/components/Section";


export default function Profile() {

    const router = useRouter();
    const { currentUser } = useAuth();
    const { id } = router.query;
    const [ user, setUser] = useState<ProfileData>();

    const [loading, setLoading] = useState<boolean>(true); 
    const [ errorMessage, setErrorMessage ] = useState<string>("");

    // Fetch user upon mount
    useEffect(() => {

        // check that id is a valid input and a number
        if (!router.isReady) {
            return;
        }

        if (typeof id === "string" && !isNaN(parseInt(id, 10)) && id) {
            fetchUser();
        }
        else {
            setTimeout(() => {
                setLoading(false)
            }, 1000)
            // setLoading(false)

            setErrorMessage("Unauthorized access");
        }
    }, [id, router.isReady])


    const fetchUser = async () => {
        try {

            // Check that current logged in user only has access to this page
            const data: ProfileData = await userService.getProfileDTO(id as string);
            if (data?.user_id === currentUser?.user_id) {
                setErrorMessage("");
                setUser(data)
            }
            else {
                setErrorMessage("Unauthorized access");
            }

        } catch (error) {
            console.error("Error fetching user:", error);
        } finally {
            setTimeout(() => {
                setLoading(false)
            }, 1000)
            setLoading(false)
        }
    }, [id, currentUser]);

    // Fetch user upon mount
    useEffect(() => {

        // check that id is a valid input and a number
        if (!router.isReady) {
            return;
        }

        if (typeof id === "string" && !isNaN(parseInt(id, 10)) && id) {
            fetchUser();
        }
        else {
            setTimeout(() => {
                setLoading(false)
            }, 1000)
            // setLoading(false)

            setErrorMessage("Unauthorized access");
        }
    }, [id, router.isReady, fetchUser])
    

    if (loading) {
        return (
            <div className="main">
                <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    minHeight: '400px',
                    flexDirection: 'column'
                }}>
                    <div style={{
                        width: '60px',
                        height: '60px',
                        border: '4px solid var(--light-bg)',
                        borderTop: '4px solid var(--primary-color)',
                        borderRadius: '50%',
                        animation: 'spin 1s linear infinite',
                        marginBottom: '1rem'
                    }}></div>
                    <h3 style={{color: 'var(--primary-color)'}}>Loading Profile...</h3>
                    <p style={{color: 'var(--text-light)'}}>Please wait while we fetch your information</p>
                </div>
                <style jsx>{`
                    @keyframes spin {
                        0% { transform: rotate(0deg); }
                        100% { transform: rotate(360deg); }
                    }
                `}</style>
            </div>
        );
    }

    return(
        <div>
            {errorMessage ? (
                <div className="main">
                    <div className="section" style={{textAlign: 'center', padding: '3rem'}}>
                        <div style={{
                            background: 'rgba(239, 68, 68, 0.1)',
                            border: '2px solid var(--danger-color)',
                            borderRadius: 'var(--border-radius)',
                            padding: '2rem',
                            maxWidth: '500px',
                            margin: '0 auto'
                        }}>
                            <h2 style={{color: 'var(--danger-color)', marginBottom: '1rem'}}>
                                Access Denied
                            </h2>
                            <p style={{color: 'var(--text-color)', marginBottom: '1.5rem'}}>
                                {errorMessage}
                            </p>
                            <button 
                                onClick={() => router.back()} 
                                className="btn btn-outline"
                                style={{marginRight: '1rem'}}
                            >
                                Go Back
                            </button>
                            <button 
                                onClick={() => router.push('/')} 
                                className="btn btn-primary"
                            >
                                Go Home
                            </button>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="main">
                    {/* Hero Section */}
                    <div className="hero-section" style={{marginBottom: '2rem'}}>
                        <h1 className="hero-subtitle">Welcome back, {user?.username}!</h1>
                        <p className="hero-description">
                            Manage your profile information and access your role-specific dashboard.
                        </p>
                    </div>

                    {/* Profile Information */}
                    <div style={{display: 'grid', gap: '1.5rem', marginBottom: '2rem'}}>
                        <Section title="Profile Information">
                            <div style={{
                                display: 'grid', 
                                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
                                gap: '2rem'
                            }}>
                                {/* Basic Info Card */}
                                <div style={{
                                    background: 'var(--light-bg)',
                                    padding: '1.5rem',
                                    borderRadius: 'var(--border-radius)',
                                    border: '1px solid var(--border-color)'
                                }}>
                                    <h3 style={{
                                        color: 'var(--primary-color)', 
                                        marginBottom: '1rem',
                                        borderBottom: '2px solid var(--border-color)',
                                        paddingBottom: '0.5rem'
                                    }}>
                                        Basic Information
                                    </h3>
                                    <div style={{display: 'grid', gap: '0.75rem'}}>
                                        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                                            <strong style={{color: 'var(--text-color)'}}>Username:</strong>
                                            <span style={{color: 'var(--text-light)'}}>{user?.username}</span>
                                        </div>
                                        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                                            <strong style={{color: 'var(--text-color)'}}>Email:</strong>
                                            <span style={{color: 'var(--text-light)'}}>{user?.email}</span>
                                        </div>
                                        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                                            <strong style={{color: 'var(--text-color)'}}>Role:</strong>
                                            <span style={{
                                                background: user?.userRole === 'Lecturer' ? 'var(--primary-color)' : 'var(--secondary-color)',
                                                color: 'white',
                                                padding: '0.25rem 0.75rem',
                                                borderRadius: '15px',
                                                fontSize: '0.9rem',
                                                fontWeight: 'bold'
                                            }}>
                                                {user?.userRole}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Account Details Card */}
                                <div style={{
                                    background: 'var(--light-bg)',
                                    padding: '1.5rem',
                                    borderRadius: 'var(--border-radius)',
                                    border: '1px solid var(--border-color)'
                                }}>
                                    <h3 style={{
                                        color: 'var(--primary-color)', 
                                        marginBottom: '1rem',
                                        borderBottom: '2px solid var(--border-color)',
                                        paddingBottom: '0.5rem'
                                    }}>
                                        Account Details
                                    </h3>
                                    <div style={{display: 'grid', gap: '0.75rem'}}>
                                        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                                            <strong style={{color: 'var(--text-color)'}}>User ID:</strong>
                                            <span style={{
                                                background: 'var(--text-light)',
                                                color: 'white',
                                                padding: '0.2rem 0.5rem',
                                                borderRadius: '5px',
                                                fontSize: '0.8rem',
                                                fontFamily: 'monospace'
                                            }}>
                                                #{user?.user_id}
                                            </span>
                                        </div>
                                        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                                            <strong style={{color: 'var(--text-color)'}}>Member Since:</strong>
                                            <span style={{color: 'var(--text-light)'}}>
                                                {user?.joinDate ? new Date(user.joinDate).toLocaleDateString('en-US', {
                                                    year: 'numeric',
                                                    month: 'long',
                                                    day: 'numeric'
                                                }) : 'N/A'}
                                            </span>
                                        </div>
                                        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                                            <strong style={{color: 'var(--text-color)'}}>Account Status:</strong>
                                            <span style={{
                                                background: 'var(--success-color)',
                                                color: 'white',
                                                padding: '0.25rem 0.75rem',
                                                borderRadius: '15px',
                                                fontSize: '0.8rem',
                                                fontWeight: 'bold'
                                            }}>
                                                Active
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Section>

                        {/* Quick Actions */}
                        <Section title="Quick Actions">
                            <div style={{
                                display: 'grid', 
                                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
                                gap: '1.5rem'
                            }}>
                                {/* Role Dashboard Card */}
                                <div style={{
                                    background: 'linear-gradient(135deg, var(--primary-color) 0%, var(--primary-dark) 100%)',
                                    color: 'white',
                                    padding: '2rem',
                                    borderRadius: 'var(--border-radius)',
                                    textAlign: 'center',
                                    boxShadow: 'var(--shadow-lg)',
                                    transition: 'var(--transition)'
                                }}>
                                    <h3 style={{marginBottom: '1rem'}}>
                                        {user?.userRole} Dashboard
                                    </h3>
                                    <p style={{marginBottom: '1.5rem', opacity: '0.9'}}>
                                        {user?.userRole === "Candidate" 
                                            ? "Create and manage your applications for tutor and lab assistant positions."
                                            : "Review applications, manage courses, and select the best candidates."
                                        }
                                    </p>
                                    <a 
                                        href={user?.userRole === "Candidate" ? "../candidates" : "../lecturers"}
                                        className="btn"
                                        style={{
                                            background: 'rgba(255, 255, 255, 0.2)',
                                            color: 'white',
                                            border: '1px solid rgba(255, 255, 255, 0.3)',
                                            textDecoration: 'none'
                                        }}
                                        onMouseOver={(e) => {
                                            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.3)';
                                        }}
                                        onMouseOut={(e) => {
                                            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
                                        }}
                                    >
                                        Access {user?.userRole} Dashboard
                                    </a>
                                </div>
                            </div>
                        </Section>
                    </div>
                </div>
            )}
        </div>
    ) 
}