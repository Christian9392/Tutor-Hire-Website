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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();


    try {


      await applicationReviewService.createApplicationReview({
        comment,
        ranking,
        selected,
        lecturer_id: currentUser?.lecturer_id.toString(),
        application_id: id
      });

      alert("Review created.");
      router.push("/lecturers"); // or wherever you want
    } catch (error) {
      console.error("Error creating application review:", error);
    }
  };

  return (
    <div>
      <a href="/lecturers">Back</a>
      <h1>Create Application Review</h1>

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
            onChange={(e) => setRanking(e.target.value)}
            min={1}
            max={5}
          />
        </label>

        <br />

        <label>
          <input
            type="checkbox"
            checked={selected}
            onChange={(e) => setSelected(e.target.checked)}
          />
          Select this applicant
        </label>

        <br />

        <button type="submit">Create Review</button>
      </form>
    </div>
  );
}
