# Fullstack Intern Quiz Web App — Project Plan

## 1. Goal
Build a web application where internship candidates can register, log in, complete a fullstack/web development quiz, and submit their answers. The company team should be able to review results, scores, and candidate potential.

## 2. Target Users

### Candidate
- Registers with email/password or magic link.
- Fills in basic profile information.
- Starts the quiz.
- Answers questions within a time limit.
- Submits the quiz.
- Sees a simple completion message, not necessarily the final score.

### Admin / Recruiter
- Logs in to admin panel.
- Views candidate list.
- Views quiz results and scores.
- Filters candidates by score/status.
- Opens candidate details.
- Marks candidates as: Passed, Maybe, Rejected, Interview.

## 3. MVP Scope

### Candidate Flow
1. Candidate opens invitation link.
2. Candidate registers or logs in.
3. Candidate completes profile:
   - Full name
   - Email
   - Phone / Telegram / LinkedIn / GitHub
   - University / course
   - Short motivation answer
4. Candidate starts quiz.
5. Candidate answers questions.
6. Candidate submits quiz.
7. Candidate sees confirmation page.

### Quiz Flow
- One active quiz per candidate.
- Quiz can be started only once.
- Timer: 25–35 minutes.
- Question types:
  - Single choice
  - Multiple choice
  - Short text answer
  - Small coding task
- Auto-score for choice questions.
- Manual or semi-manual review for text/coding answers.

### Admin Flow
- Dashboard with candidate statistics.
- Candidate table:
  - Name
  - Email
  - Score
  - JS score
  - Logic score
  - Motivation score
  - Status
  - Submitted date
- Candidate detail page:
  - Profile
  - Answers
  - Auto-score
  - Notes
  - Final decision status

## 4. Recommended Tech Stack

### Frontend
- React + TypeScript
- Vite or Next.js
- Ant Design or shadcn/ui
- TanStack Query
- React Hook Form + Zod

### Backend
- Node.js + NestJS or Express
- PostgreSQL
- Prisma ORM
- JWT/session auth

### Auth Options
- Simple email/password for MVP
- Magic link is also good for candidates
- Admin role should be protected separately

### Deployment
- Frontend: Vercel, AWS Amplify, or S3 + CloudFront
- Backend: Render, Railway, AWS ECS, or EC2
- Database: Supabase Postgres, Neon, RDS, or Railway Postgres

## 5. Database Model Draft

### User
- id
- email
- passwordHash / authProvider
- role: candidate | admin
- createdAt

### CandidateProfile
- id
- userId
- fullName
- phone
- telegram
- linkedIn
- github
- university
- motivation
- createdAt

### Quiz
- id
- title
- description
- durationMinutes
- isActive

### Question
- id
- quizId
- type: single_choice | multiple_choice | short_text | coding
- category: js | web | logic | backend | motivation
- difficulty: easy | medium
- text
- optionsJson
- correctAnswerJson
- points
- order

### QuizAttempt
- id
- quizId
- userId
- startedAt
- submittedAt
- status: in_progress | submitted | expired
- totalScore
- jsScore
- webScore
- logicScore
- motivationScore

### Answer
- id
- attemptId
- questionId
- answerJson
- isCorrect
- score
- manualScore
- reviewerComment

### CandidateReview
- id
- userId
- reviewerId
- status: new | passed | maybe | rejected | interview
- notes
- createdAt
- updatedAt

## 6. Scoring Model

Total: 100 points.

Suggested distribution:
- JavaScript basics: 40 points
- HTML/CSS/Web basics: 20 points
- Logic/debugging: 25 points
- Motivation/growth mindset: 15 points

Suggested decision rules:
- 70–100: Strong candidate
- 55–69: Potential candidate
- 45–54: Weak but possible if motivation is strong
- <45: Reject

Hard reject signals:
- Very low JS score
- Empty coding answers
- Extremely passive motivation answers
- Suspiciously generic AI-like text with no personal detail

## 7. Anti-Cheat / Quality Controls

For MVP:
- Randomize question order.
- Randomize answer options.
- Limit quiz to one attempt.
- Add timer.
- Store startedAt/submittedAt.
- Add several reasoning questions that require explanation.
- Do not show correct answers after submission.

Optional later:
- Question bank with random subsets.
- Browser focus tracking.
- Similarity detection for open answers.
- Admin flag for suspicious attempts.

## 8. Pages

### Public
- Landing / invitation page
- Login
- Register

### Candidate
- Profile form
- Quiz instructions
- Quiz page
- Submission success page

### Admin
- Admin login
- Dashboard
- Candidate list
- Candidate details
- Question management
- Quiz settings

## 9. API Draft

### Auth
- POST /auth/register
- POST /auth/login
- POST /auth/logout
- GET /auth/me

### Candidate
- GET /candidate/profile
- PUT /candidate/profile

### Quiz
- GET /quiz/active
- POST /quiz/:quizId/start
- GET /quiz/attempt/:attemptId
- POST /quiz/attempt/:attemptId/answer
- POST /quiz/attempt/:attemptId/submit

### Admin
- GET /admin/candidates
- GET /admin/candidates/:id
- PATCH /admin/candidates/:id/status
- PATCH /admin/answers/:answerId/review
- CRUD /admin/questions

## 10. Implementation Plan

### Phase 1 — Foundation
- Create frontend and backend projects.
- Configure TypeScript, linting, formatting.
- Set up PostgreSQL and Prisma.
- Add base auth.
- Add user roles.

### Phase 2 — Candidate Flow
- Registration/login pages.
- Candidate profile page.
- Active quiz loading.
- Start quiz endpoint.
- Quiz UI with timer.
- Answer saving.
- Submit attempt.
- Completion page.

### Phase 3 — Scoring
- Implement auto-scoring for single/multiple choice.
- Store score by category.
- Add basic manual review fields for text/coding questions.
- Add decision thresholds.

### Phase 4 — Admin Panel
- Candidate list.
- Candidate details.
- Answer review.
- Status management.
- Basic dashboard metrics.

### Phase 5 — Question Management
- Create/edit/delete questions.
- Activate/deactivate quiz.
- Import seed questions.
- Randomize question order.

### Phase 6 — Polish and Security
- Validate forms with Zod.
- Protect routes.
- Add error handling.
- Add loading states.
- Add basic audit fields.
- Test the full candidate flow.

## 11. Suggested MVP Timeline

### Week 1
- Project setup
- Database schema
- Auth
- Candidate registration/profile

### Week 2
- Quiz flow
- Timer
- Answer saving
- Submit logic
- Auto-scoring

### Week 3
- Admin dashboard
- Candidate list/details
- Manual review
- Candidate statuses

### Week 4
- Question management
- Seed data
- UI polish
- Testing
- Deployment

## 12. Future Improvements

- Invite links per campaign.
- Email notifications.
- Export candidates to CSV/XLSX.
- AI-assisted review for open answers.
- Question difficulty calibration.
- Candidate comparison view.
- Code editor for coding questions.
- GitHub profile import.
