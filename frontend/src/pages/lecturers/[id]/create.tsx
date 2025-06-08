import React, { useState } from "react";
import { useRouter } from 'next/router';
import applicationReviewService from "@/services/applicationReviewService";
import { useAuth } from "@/context/AuthContext";

export default function Create() {
  const router = useRouter();
  const { id } = router.query;
  const { currentUser } = useAuth();

  const [comment, setComment] = useState("");
  const [ranking, setRanking] = useState<string>("1");
  const [selected, setSelected] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await applicationReviewService.createApplicationReview({
        comment,
        ranking,
        selected,
        lecturer_id: currentUser?.lecturer_id.toString(),
        application_id: id
      });

      alert("Review created successfully!");
      router.push("/lecturers");
    } catch (error) {
      console.error("Error creating application review:", error);
      alert("Error creating review. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="main">
      {/* header sec */}
      <div className="hero-section" style={{marginBottom: '2rem'}}>
        <h1 className="hero-subtitle">Create Application Review</h1>
        <p className="hero-description">
          Evaluate the applicant and provide your assessment to help with the selection process.
        </p>
      </div>

      {/* nav */}
      <div style={{marginBottom: '2rem'}}>
        <a 
          href="/lecturers"
          className="btn btn-outline"
          style={{
            textDecoration: 'none',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}
        >
          ← Back to Dashboard
        </a>
      </div>

      {/* recview form */}
      <div className="section" style={{maxWidth: '800px', margin: '0 auto'}}>
        <div style={{marginBottom: '2rem', textAlign: 'center'}}>
          <h2 style={{color: 'var(--primary-color)', marginBottom: '0.5rem'}}>
            Review Form
          </h2>
          <p style={{color: 'var(--text-light)'}}>
            Complete all fields to submit your review for Application #{id}
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{display: 'grid', gap: '2rem'}}>
          {/* comment sec */}
          <div className="form-text">
            <h3>Review Comment</h3>
            <p style={{
              fontSize: '0.9rem', 
              color: 'var(--text-light)', 
              marginBottom: '0.75rem'
            }}>
              Provide detailed feedback about the applicant's qualifications, experience, and suitability for the role.
            </p>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={6}
              placeholder="Enter your detailed review of the applicant's qualifications, experience, and fit for the position..."
              required
              style={{
                resize: 'vertical',
                minHeight: '120px',
                borderRadius: 'var(--border-radius)',
                border: '1px solid var(--border-color)',
                padding: '1rem',
                fontSize: '1rem',
                lineHeight: '1.5'
              }}
            />
            <div style={{
              fontSize: '0.8rem', 
              color: 'var(--text-light)', 
              marginTop: '0.5rem'
            }}>
              {comment.length} characters
            </div>
          </div>

          {/* ranking sec */}
          <div className="form-dropdown">
            <h3>Applicant Ranking</h3>
            <p style={{
              fontSize: '0.9rem', 
              color: 'var(--text-light)', 
              marginBottom: '0.75rem'
            }}>
              Rate the applicant on a scale of 1-5 (1 = Poor, 5 = Excellent)
            </p>
            <div style={{display: 'flex', alignItems: 'center', gap: '1rem'}}>
              <input
                type="number"
                value={ranking}
                onChange={(e) => setRanking(e.target.value)}
                min={1}
                max={5}
                required
                style={{
                  width: '80px',
                  padding: '0.75rem',
                  fontSize: '1.2rem',
                  textAlign: 'center',
                  border: '2px solid var(--border-color)',
                  borderRadius: 'var(--border-radius)',
                  fontWeight: 'bold'
                }}
              />
              <div style={{flex: 1}}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '0.8rem',
                  color: 'var(--text-light)',
                  marginBottom: '0.5rem'
                }}>
                  <span>1 - Poor</span>
                  <span>2 - Fair</span>
                  <span>3 - Good</span>
                  <span>4 - Very Good</span>
                  <span>5 - Excellent</span>
                </div>
                <div style={{
                  height: '6px',
                  background: 'var(--light-bg)',
                  borderRadius: '3px',
                  position: 'relative',
                  overflow: 'hidden'
                }}>
                  <div style={{
                    height: '100%',
                    width: `${(parseInt(ranking) / 5) * 100}%`,
                    background: parseInt(ranking) <= 2 ? 'var(--danger-color)' : 
                               parseInt(ranking) === 3 ? 'var(--warning-color)' : 
                               'var(--success-color)',
                    borderRadius: '3px',
                    transition: 'var(--transition)'
                  }}></div>
                </div>
              </div>
            </div>
          </div>

          {/* selection sec */}
          <div style={{
            background: 'var(--light-bg)',
            padding: '1.5rem',
            borderRadius: 'var(--border-radius)',
            border: '1px solid var(--border-color)'
          }}>
            <h3 style={{marginBottom: '1rem'}}>Selection Decision</h3>
            <label style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              cursor: 'pointer',
              padding: '1rem',
              background: selected ? 'rgba(16, 185, 129, 0.1)' : 'white',
              border: selected ? '2px solid var(--success-color)' : '1px solid var(--border-color)',
              borderRadius: 'var(--border-radius)',
              transition: 'var(--transition)'
            }}>
              <input
                type="checkbox"
                checked={selected}
                onChange={(e) => setSelected(e.target.checked)}
                style={{
                  width: '20px',
                  height: '20px',
                  accentColor: 'var(--success-color)'
                }}
              />
              <div>
                <div style={{
                  fontWeight: 'bold',
                  color: selected ? 'var(--success-color)' : 'var(--text-color)',
                  marginBottom: '0.25rem'
                }}>
                  Select this applicant for the position
                </div>
                <div style={{
                  fontSize: '0.9rem',
                  color: 'var(--text-light)'
                }}>
                  Check this box if you want to recommend this candidate for the role
                </div>
              </div>
            </label>
          </div>

          {/* submit section */}
          <div style={{
            borderTop: '1px solid var(--border-color)',
            paddingTop: '2rem',
            display: 'flex',
            gap: '1rem',
            justifyContent: 'center'
          }}>
            <button 
              type="submit" 
              disabled={isSubmitting}
              className="btn btn-primary btn-lg"
              style={{
                minWidth: '180px',
                position: 'relative',
                opacity: isSubmitting ? 0.7 : 1
              }}
            >
              {isSubmitting ? (
                <span style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
                  <div style={{
                    width: '16px',
                    height: '16px',
                    border: '2px solid rgba(255,255,255,0.3)',
                    borderTop: '2px solid white',
                    borderRadius: '50%',
                    animation: 'spin 1s linear infinite'
                  }}></div>
                  Creating Review...
                </span>
              ) : (
                'Create Review'
              )}
            </button>
            
            <button 
              type="button"
              onClick={() => router.push('/lecturers')}
              className="btn btn-outline btn-lg"
              disabled={isSubmitting}
              style={{minWidth: '180px'}}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}