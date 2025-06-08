import React, { useState, useEffect } from "react";
import { useRouter } from 'next/router';
import applicationReviewService from "@/services/applicationReviewService";
import { ApplicationReview } from "@/types/applicationReview";

export default function Edit() {
  const router = useRouter();
  const { id } = router.query;

  console.log(id)

  const [applicationReview, setApplicationReview] = useState<ApplicationReview | null>(null);
  const [comment, setComment] = useState("");
  const [ranking, setRanking] = useState<string>("0");
  const [selected, setSelected] = useState<boolean>(false);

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
      }
    };

    fetchApplicationReview();
  }, [router.isReady, id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!applicationReview) return;

    try {
      if (!selected) {
        const confirmDelete = window.confirm("This will delete this review. Continue?");

        if (!confirmDelete) return;

        await applicationReviewService.deleteApplicationReview(applicationReview.application_review_id.toString());
        alert("Review deleted.");
        router.push("/lecturers");
        return;
      }
      else {

        await applicationReviewService.updateApplicationReview(applicationReview.application_review_id.toString(), {
          comment,
          ranking,
          selected,
        });
      }

      alert("Review updated.");
    } catch (error) {
      console.error("Error updating application review:", error);
    }
  };

  if (!applicationReview) return <p>Loading...</p>;

  return (
    <div>
      <a href="/lecturers">Back</a>
      <h1>Edit Application Review</h1>

      <form onSubmit={handleSubmit}>
        <label>
          Comment:
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows={4}
          />
        </label>

        <br />

        <label>
          Ranking:
          <input
            type="number"
            value={ranking}
            onChange={(e) => setRanking((e.target.value))}
          />
        </label>

        <br />

        <label>
          <input
            type="checkbox"
            checked={selected}
            onChange={(e) => setSelected(e.target.checked)}
          />
          NOTE: Unticking selected will delete this review (you no longer select this applicant)
          Selected
        </label>

        <br />

        <button type="submit">Save Changes</button>
      </form>
    </div>
  );
}
