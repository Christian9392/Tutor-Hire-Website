import React, { useState, useEffect } from "react";
import { useRouter } from 'next/router';
import applicationReviewService from "@/services/applicationReviewService";
import { ApplicationReview } from "@/types/applicationReview";

export default function Edit() {
  const router = useRouter();
  const { id } = router.query;

  const [applicationReview, setApplicationReview] = useState<ApplicationReview | null>(null);
  const [comment, setComment] = useState("");
  const [ranking, setRanking] = useState<string>("0");
  const [selected, setSelected] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    if (!router.isReady || typeof id !== "string") return;

    const fetchApplicationReview = async () => {
      try {
        const review = await applicationReviewService.getApplicationReview(id);
        setApplicationReview(review);
        setComment(review.comment);
        setRanking(review.ranking);
        setSelected(review.selected);
      } catch (error) {
        console.error("Error fetching application review:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchApplicationReview();
  }, [router.isReady, id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!applicationReview) return;
    
    setIsSubmitting(true);

    try {
      if (!selected) {
        const confirmDelete = window.confirm("This will delete this review. Continue?");

        if (!confirmDelete) {
          setIsSubmitting(false);
          return;
        }

        await applicationReviewService.deleteApplicationReview(applicationReview.application_review_id.toString());
        alert("Review deleted successfully!");
        router.push("/lecturers");
        return;
      } else {
        await applicationReviewService.updateApplicationReview(applicationReview.application_review_id.toString(), {
          comment,
          ranking,
          selected,
        });
      }

      alert("Review updated successfully!");
      router.push("/lecturers");
    } catch (error) {
      console.error("Error updating application review:", error);
      alert("Error updating review. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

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
          <h3 style={{color: 'var(--primary-color)'}}>Loading Review...</h3>
          <p style={{color: 'var(--text-light)'}}>Please wait while we fetch the review details</p>
        </div>
      </div>
    );
  }

  if (!applicationReview) {
    return (
      <div className="main">
        <div className="section" style={{textAlign: 'center', padding: '3rem'}}>
          <h2 style={{color: 'var(--danger-color)', marginBottom: '1rem'}}>Review Not Found</h2>
          <p>The review you're looking for could not be found.</p>
          <button 
            onClick={() => router.push('/lecturers')} 
            className="btn btn-primary"
            style={{marginTop: '1rem'}}
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="main">
      {/* header section */}
      <div className="hero-section" style={{marginBottom: '2rem'}}>
        <h1 className="hero-subtitle">Edit Application Review</h1>
        <p className="hero-description">
          Update your assessment and selection decision for this application.
        </p>
      </div>

      {/* nvaigation */}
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

      {/* review form */}
      <div className="section" style={{maxWidth: '800px', margin: '0 auto'}}>
        <div style={{marginBottom: '2rem', textAlign: 'center'}}>
          <h2 style={{color: 'var(--primary-color)', marginBottom: '0.5rem'}}>
            Edit Review
          </h2>
          <p style={{color: 'var(--text-light)'}}>
            Review ID: #{applicationReview.application_review_id} | Application ID: #{id}
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{display: 'grid', gap: '2rem'}}>
          {/* comment section */}
          <div className="form-text">
            <h3>Review Comment</h3>
            <p style={{
              fontSize: '0.9rem', 
              color: 'var(--text-light)', 
              marginBottom: '0.75rem'
            }}>
              Update your detailed feedback about the applicant's qualifications and suitability.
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

          {/* ranking section */}
          <div className="form-dropdown">
            <h3>Applicant Ranking</h3>
            <p style={{
              fontSize: '0.9rem', 
              color: 'var(--text-light)', 
              marginBottom: '0.75rem'
            }}>
              Update the rating on a scale of 1-5 (1 = Poor, 5 = Excellent)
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

          {/* selection warning */}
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
              background: selected ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
              border: selected ? '2px solid var(--success-color)' : '2px solid var(--danger-color)',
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
                  accentColor: selected ? 'var(--success-color)' : 'var(--danger-color)'
                }}
              />
              <div>
                <div style={{
                  fontWeight: 'bold',
                  color: selected ? 'var(--success-color)' : 'var(--danger-color)',
                  marginBottom: '0.25rem'
                }}>
                  {selected ? 'Applicant is selected' : 'Applicant is not selected'}
                </div>
                <div style={{
                  fontSize: '0.9rem',
                  color: 'var(--text-light)'
                }}>
                  {selected 
                    ? 'This candidate is recommended for the position'
                    : 'This candidate is not recommended for the position'
                  }
                </div>
              </div>
            </label>

            {/* warningh */}
            {!selected && (
              <div style={{
                marginTop: '1rem',
                padding: '1rem',
                background: 'rgba(239, 68, 68, 0.1)',
                border: '1px solid var(--danger-color)',
                borderRadius: 'var(--border-radius)'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  color: 'var(--danger-color)',
                  fontWeight: 'bold',
                  marginBottom: '0.5rem'
                }}>
                  <span style={{fontSize: '1.2rem'}}>⚠️</span>
                  Warning: Review Deletion
                </div>
                <p style={{color: 'var(--text-color)', fontSize: '0.9rem'}}>
                  Unchecking the selection will permanently delete this review when you save changes. 
                  This action cannot be undone.
                </p>
              </div>
            )}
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
              className={`btn btn-lg ${selected ? 'btn-primary' : 'btn'}`}
              style={{
                minWidth: '180px',
                position: 'relative',
                opacity: isSubmitting ? 0.7 : 1,
                background: !selected ? 'var(--danger-color)' : undefined,
                color: !selected ? 'white' : undefined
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
                  {selected ? 'Updating...' : 'Deleting...'}
                </span>
              ) : (
                selected ? 'Save Changes' : 'Delete Review'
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

        {/* guidlines  */}
        <div style={{
          marginTop: '3rem',
          padding: '1.5rem',
          background: 'rgba(59, 130, 246, 0.05)',
          border: '1px solid rgba(59, 130, 246, 0.2)',
          borderRadius: 'var(--border-radius)'
        }}>
          <h4 style={{color: 'var(--primary-color)', marginBottom: '1rem'}}>
            Edit Guidelines
          </h4>
          <ul style={{
            color: 'var(--text-light)',
            lineHeight: '1.6',
            paddingLeft: '1.5rem'
          }}>
            <li style={{marginBottom: '0.5rem'}}>
              Update your review to reflect any new insights or changed circumstances
            </li>
            <li style={{marginBottom: '0.5rem'}}>
              Be sure to save your changes when you're satisfied with the updated review
            </li>
            <li style={{marginBottom: '0.5rem'}}>
              Unchecking "selected" will permanently delete this review
            </li>
            <li>
              Consider the impact of your changes on the overall selection process
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}