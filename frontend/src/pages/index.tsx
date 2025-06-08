import React from "react";
import Section from "@/components/Section";
import Link from "next/link";

export default function Home() {
  return (
    <main className="main">
        {/* Enhanced Hero Section */}
        <div className="hero-section" style={{
            background: 'linear-gradient(135deg, var(--primary-color) 0%, var(--primary-dark) 100%)',
            color: 'white',
            textAlign: 'center',
            padding: '4rem 2rem',
            marginBottom: '3rem'
        }}>
            <div style={{maxWidth: '800px', margin: '0 auto'}}>
                <h1 style={{
                    fontSize: '3rem',
                    fontWeight: '700',
                    marginBottom: '1rem',
                    lineHeight: '1.2'
                }}>
                    Welcome to TeachTeam
                </h1>
                <h2 className="hero-subtitle" style={{
                    fontSize: '1.5rem',
                    fontWeight: '400',
                    marginBottom: '1.5rem',
                    opacity: '0.9'
                }}>
                    Connecting Qualified Tutors with Academic Courses
                </h2>
                <p className="hero-description" style={{
                    fontSize: '1.2rem',
                    marginBottom: '2rem',
                    opacity: '0.8',
                    lineHeight: '1.6'
                }}>
                    TeachTeam streamlines the process of hiring tutors by facilitating robust interactions 
                    between tutor applicants and lecturers.
                </p>
                <div className="hero-actions" style={{display: 'flex', gap: '1rem', justifyContent: 'center'}}>
                    <Link 
                        href="/sign-in" 
                        className="btn"
                        style={{
                            background: 'white',
                            color: 'var(--primary-color)',
                            padding: '0.75rem 2rem',
                            textDecoration: 'none',
                            fontWeight: 'bold',
                            borderRadius: 'var(--border-radius)',
                            boxShadow: 'var(--shadow)',
                            transition: 'var(--transition)'
                        }}
                    >
                        Get Started Today
                    </Link>
                </div>
            </div>
        </div>

        {/* features grid */}
        <div className="features-grid" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
            gap: '2rem',
            marginBottom: '4rem'
        }}>
            {/* tutors card */}
            <div style={{
                background: 'white',
                padding: '2.5rem',
                borderRadius: 'var(--border-radius)',
                boxShadow: 'var(--shadow-lg)',
                textAlign: 'center',
                border: '1px solid var(--border-color)',
                transition: 'var(--transition)',
                position: 'relative',
                overflow: 'hidden'
            }}>
                <div style={{
                    position: 'absolute',
                    top: '0',
                    left: '0',
                    right: '0',
                    height: '4px',
                    background: 'var(--secondary-color)'
                }}></div>
                <div style={{
                    width: '80px',
                    height: '80px',
                    background: 'linear-gradient(135deg, var(--secondary-color), var(--secondary-dark))',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 1.5rem',
                    color: 'white',
                    fontSize: '2rem',
                    fontWeight: 'bold'
                }}>
                    T
                </div>
                <h3 style={{
                    fontSize: '1.5rem',
                    color: 'var(--text-color)',
                    marginBottom: '1rem'
                }}>
                    For Tutors
                </h3>
                <p style={{
                    color: 'var(--text-light)',
                    marginBottom: '2rem',
                    lineHeight: '1.6'
                }}>
                    Apply for tutor roles for available courses. List your credentials, skills and availability 
                    to stand out to potential course coordinators.
                </p>
                <div style={{
                    background: 'var(--light-bg)',
                    padding: '1rem',
                    borderRadius: 'var(--border-radius)',
                    marginBottom: '1.5rem'
                }}>
                    <h4 style={{color: 'var(--text-color)', marginBottom: '0.5rem'}}>Key Features:</h4>
                    <ul style={{
                        listStyle: 'none',
                        padding: '0',
                        color: 'var(--text-light)',
                        fontSize: '0.9rem'
                    }}>
                        <li style={{marginBottom: '0.25rem'}}>• Create detailed applications</li>
                        <li style={{marginBottom: '0.25rem'}}>• Showcase your skills & experience</li>
                        <li style={{marginBottom: '0.25rem'}}>• Track application status</li>
                    </ul>
                </div>
                <Link 
                    href="/sign-in" 
                    className="btn"
                    style={{
                        background: 'var(--secondary-color)',
                        color: 'white',
                        textDecoration: 'none',
                        padding: '0.75rem 1.5rem',
                        borderRadius: 'var(--border-radius)',
                        fontWeight: 'bold',
                        transition: 'var(--transition)'
                    }}
                >
                    Start as Tutor
                </Link>
            </div>

            {/* lecturers card */}
            <div style={{
                background: 'white',
                padding: '2.5rem',
                borderRadius: 'var(--border-radius)',
                boxShadow: 'var(--shadow-lg)',
                textAlign: 'center',
                border: '1px solid var(--border-color)',
                transition: 'var(--transition)',
                position: 'relative',
                overflow: 'hidden'
            }}>
                <div style={{
                    position: 'absolute',
                    top: '0',
                    left: '0',
                    right: '0',
                    height: '4px',
                    background: 'var(--primary-color)'
                }}></div>
                <div style={{
                    width: '80px',
                    height: '80px',
                    background: 'linear-gradient(135deg, var(--primary-color), var(--primary-dark))',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 1.5rem',
                    color: 'white',
                    fontSize: '2rem',
                    fontWeight: 'bold'
                }}>
                    L
                </div>
                <h3 style={{
                    fontSize: '1.5rem',
                    color: 'var(--text-color)',
                    marginBottom: '1rem'
                }}>
                    For Lecturers
                </h3>
                <p style={{
                    color: 'var(--text-light)',
                    marginBottom: '2rem',
                    lineHeight: '1.6'
                }}>
                    Review applicants, view their skills and credentials, select candidates that best 
                    fit your course requirements.
                </p>
                <div style={{
                    background: 'var(--light-bg)',
                    padding: '1rem',
                    borderRadius: 'var(--border-radius)',
                    marginBottom: '1.5rem'
                }}>
                    <h4 style={{color: 'var(--text-color)', marginBottom: '0.5rem'}}>Key Features:</h4>
                    <ul style={{
                        listStyle: 'none',
                        padding: '0',
                        color: 'var(--text-light)',
                        fontSize: '0.9rem'
                    }}>
                        <li style={{marginBottom: '0.25rem'}}>• Review detailed applications</li>
                        <li style={{marginBottom: '0.25rem'}}>• Filter by skills & availability</li>
                        <li style={{marginBottom: '0.25rem'}}>• Manage selection process</li>
                    </ul>
                </div>
                <Link 
                    href="/sign-in" 
                    className="btn"
                    style={{
                        background: 'var(--primary-color)',
                        color: 'white',
                        textDecoration: 'none',
                        padding: '0.75rem 1.5rem',
                        borderRadius: 'var(--border-radius)',
                        fontWeight: 'bold',
                        transition: 'var(--transition)'
                    }}
                >
                    Start as Lecturer
                </Link>
            </div>
        </div>

        {/* info sec */}
        <Section title="How It Works" id="how-it-works">
            <div style={{textAlign: 'center', marginBottom: '3rem'}}>
                <p style={{
                    fontSize: '1.1rem',
                    color: 'var(--text-light)',
                    maxWidth: '600px',
                    margin: '0 auto'
                }}>
                    Getting started with TeachTeam is simple. Follow these three easy steps to begin your journey.
                </p>
            </div>
            
            <div className="process-steps" style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '2rem',
                marginTop: '2rem'
            }}>
                <div className="process-step" style={{
                    background: 'white',
                    padding: '2rem',
                    borderRadius: 'var(--border-radius)',
                    textAlign: 'center',
                    boxShadow: 'var(--shadow)',
                    border: '1px solid var(--border-color)',
                    position: 'relative',
                    transition: 'var(--transition)'
                }}> 
                    <div className="step-number" style={{
                        width: '60px',
                        height: '60px',
                        background: 'linear-gradient(135deg, var(--primary-color), var(--primary-dark))',
                        color: 'white',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 1.5rem',
                        fontSize: '1.5rem',
                        fontWeight: 'bold',
                        boxShadow: 'var(--shadow)'
                    }}>
                        1
                    </div>
                    <h3 style={{
                        color: 'var(--text-color)',
                        marginBottom: '1rem',
                        fontSize: '1.25rem'
                    }}>
                        Create an Account
                    </h3>
                    <p style={{
                        color: 'var(--text-light)',
                        lineHeight: '1.6',
                        marginBottom: '1.5rem'
                    }}>
                        Sign up as a tutor or lecturer to access the platform. Choose your role and 
                        complete the registration process.
                    </p>
                    <div style={{
                        padding: '0.75rem',
                        background: 'rgba(59, 130, 246, 0.1)',
                        borderRadius: 'var(--border-radius)',
                        border: '1px solid rgba(59, 130, 246, 0.2)'
                    }}>
                        <span style={{
                            color: 'var(--primary-color)',
                            fontWeight: 'bold',
                            fontSize: '0.9rem'
                        }}>
                            Quick & Easy Registration
                        </span>
                    </div>
                </div>

                <div className="process-step" style={{
                    background: 'white',
                    padding: '2rem',
                    borderRadius: 'var(--border-radius)',
                    textAlign: 'center',
                    boxShadow: 'var(--shadow)',
                    border: '1px solid var(--border-color)',
                    position: 'relative',
                    transition: 'var(--transition)'
                }}> 
                    <div className="step-number" style={{
                        width: '60px',
                        height: '60px',
                        background: 'linear-gradient(135deg, var(--secondary-color), var(--secondary-dark))',
                        color: 'white',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 1.5rem',
                        fontSize: '1.5rem',
                        fontWeight: 'bold',
                        boxShadow: 'var(--shadow)'
                    }}>
                        2
                    </div>
                    <h3 style={{
                        color: 'var(--text-color)',
                        marginBottom: '1rem',
                        fontSize: '1.25rem'
                    }}>
                        Complete Your Profile
                    </h3>
                    <p style={{
                        color: 'var(--text-light)',
                        lineHeight: '1.6',
                        marginBottom: '1.5rem'
                    }}>
                        Add your skills, academic credentials, and availability to create a 
                        comprehensive profile that showcases your expertise.
                    </p>
                    <div style={{
                        padding: '0.75rem',
                        background: 'rgba(16, 185, 129, 0.1)',
                        borderRadius: 'var(--border-radius)',
                        border: '1px solid rgba(16, 185, 129, 0.2)'
                    }}>
                        <span style={{
                            color: 'var(--secondary-color)',
                            fontWeight: 'bold',
                            fontSize: '0.9rem'
                        }}>
                            Showcase Your Skills
                        </span>
                    </div>
                </div>

                <div className="process-step" style={{
                    background: 'white',
                    padding: '2rem',
                    borderRadius: 'var(--border-radius)',
                    textAlign: 'center',
                    boxShadow: 'var(--shadow)',
                    border: '1px solid var(--border-color)',
                    position: 'relative',
                    transition: 'var(--transition)'
                }}> 
                    <div className="step-number" style={{
                        width: '60px',
                        height: '60px',
                        background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                        color: 'white',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 1.5rem',
                        fontSize: '1.5rem',
                        fontWeight: 'bold',
                        boxShadow: 'var(--shadow)'
                    }}>
                        3
                    </div>
                    <h3 style={{
                        color: 'var(--text-color)',
                        marginBottom: '1rem',
                        fontSize: '1.25rem'
                    }}>
                        Apply or Review
                    </h3>
                    <p style={{
                        color: 'var(--text-light)',
                        lineHeight: '1.6',
                        marginBottom: '1.5rem'
                    }}>
                        Tutors can apply for available courses, while lecturers can review 
                        applications and select the best candidates.
                    </p>
                    <div style={{
                        padding: '0.75rem',
                        background: 'rgba(245, 158, 11, 0.1)',
                        borderRadius: 'var(--border-radius)',
                        border: '1px solid rgba(245, 158, 11, 0.2)'
                    }}>
                        <span style={{
                            color: '#d97706',
                            fontWeight: 'bold',
                            fontSize: '0.9rem'
                        }}>
                            Start Connecting
                        </span>
                    </div>
                </div>
            </div>
        </Section>
    </main>
  );
}