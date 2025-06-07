import { Router } from "express";
import { ApplicationController } from "../controller/ApplicationController";
import { CandidateController } from "../controller/CandidateController";
import { CourseController } from "../controller/CourseController";
import { LecturerController } from "../controller/LecturerController";
import { LecturerCourseAssignmentController } from "../controller/LecturerCourseAssignmentController";
import { ReviewController } from "../controller/ReviewController";

const router = Router();

// Initialize controllers
const applicationController = new ApplicationController();
const candidateController = new CandidateController();
const courseController = new CourseController();
const lecturerController = new LecturerController();
const lecturerCourseAssignmentController = new LecturerCourseAssignmentController();
const reviewController = new ReviewController();

// Application routes
router.post('/applications', applicationController.createApplication);
// router.get('/applications/candidate/:candidateId', applicationController.getApplicationsByCandidate);
// router.get('/applications/course/:courseId', applicationController.getApplicationsByCourse);
// router.put('/applications/:id', applicationController.updateApplications);
// router.delete('/applications/:id', applicationController.deleteApplication);
// router.get('/applications/:id/reviews', applicationController.getApplicationReviews);

// Candidate routes
// router.get('/candidates/:id', candidateController.getCandidateById);
// router.get('/candidates/:id/applications', candidateController.getCandidateApplications);
// router.get('/candidates/:candidateId/applications/:applicationId/status', candidateController.getApplicationStatus);

// Course routes
// router.get('/courses', courseController.getAllCourses);
// router.get('/courses/:id', courseController.getCourseById);
// router.post('/courses', courseController.createCourse);
// router.put('/courses/:id', courseController.updateCourse);
// router.delete('/courses/:id', courseController.deleteCourse);
// router.get('/courses/lecturer/:lecturerId', courseController.getCourseByLecturer);

// Lecturer routes
router.get('/lecturers/:id', lecturerController.getLecturerById);
router.get('/lecturers/:id/courses', lecturerController.getAssignedCourses);
router.get('/lecturers/:lecturerId/courses/:courseId/applications', lecturerController.getApplicationsForCourse);
router.get('/lecturers/:id/applications/filter', lecturerController.filterApplications);

// Lecturer Course Assignment routes
router.post('/assignments', lecturerCourseAssignmentController.assignLecturerToCourse);
router.delete('/assignments/:lecturerId/:courseId', lecturerCourseAssignmentController.removeLecturerFromCourse);
router.get('/assignments/lecturer/:lecturerId', lecturerCourseAssignmentController.getLecturerAssignments);
router.get('/assignments/course/:courseId', lecturerCourseAssignmentController.getCourseAssignments);
router.post('/assignments/bulk', lecturerCourseAssignmentController.bulkAssignments);

// Review routes
router.post('/reviews', reviewController.createReview);
router.put('/reviews/:id', reviewController.updateReview);
router.get('/reviews/lecturer/:lecturerId', reviewController.getReviewsByLecturer);
router.get('/reviews/application/:applicationId', reviewController.getReviewsByApplication);
router.post('/reviews/:id/select', reviewController.selectCandidate);
router.post('/reviews/rank', reviewController.rankApplications);

export default router;