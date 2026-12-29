# Database design

PostgreSQL on Supabase. UUID keys, `created_at`/`updated_at` everywhere, RLS on every table. This is the design; the SQL migrations are written in Phase 3.

```mermaid
erDiagram
  roles ||--o{ profiles : has
  roles ||--o{ role_permissions : grants
  permissions ||--o{ role_permissions : in
  profiles |o--o| candidates : "login for"
  candidates ||--o| candidate_identity : "passport"
  candidates ||--o{ candidate_education : has
  candidates ||--o{ candidate_experience : has
  candidates ||--o{ candidate_training : has
  candidates ||--o{ candidate_skills : has
  candidates ||--o{ candidate_languages : has
  candidates ||--o{ candidate_documents : uploads
  candidates ||--o{ candidate_notes : "internal"
  profiles |o--o{ candidates : "recruiter of"
  employers ||--o{ employer_documents : has
  employers |o--o{ employer_inquiries : "converted from"
  employers ||--o{ job_orders : places
  employers ||--o{ jobs : offers
  job_orders |o--o{ jobs : fills
  jobs ||--o{ applications : receives
  candidates ||--o{ applications : submits
  applications ||--o{ application_status_history : records
  applications ||--o{ application_notes : "internal"
  applications ||--o{ interviews : has
  profiles |o--o{ interviews : conducts
  profiles ||--o{ notifications : receives
  profiles |o--o{ activity_logs : performs
```

Stand-alone tables: `website_pages`, `page_sections`, `banners`, `services`, `industries`, `team_members`, `success_stories`, `testimonials`, `gallery`, `faqs`, `media_assets`, `contact_messages`, `email_logs`, `system_settings`, `status_transitions`, `rate_limits`.

## Additions to the requested list, and why

| Added | Reason |
|---|---|
| `candidate_identity` | Passport details sit apart so only permitted staff can read them |
| `application_notes`, `candidate_notes` | Database rules work on whole rows, so internal notes must not share a row the candidate can read |
| `status_transitions` | The allowed moves are data, enforced by the database |
| `candidate_skills`, `_languages`, `_training` | Searchable instead of buried in text |
| `page_sections`, `industries`, `media_assets`, `contact_messages` | Needed for full CMS control and the contact form |
| `rate_limits` | Slows repeated form and login abuse |

## Application workflow

```mermaid
stateDiagram-v2
  [*] --> New
  New --> UnderReview
  UnderReview --> Shortlisted
  Shortlisted --> InterviewScheduled
  InterviewScheduled --> Selected
  Selected --> MedicalProcessing
  MedicalProcessing --> VisaProcessing
  VisaProcessing --> Deployed
  Deployed --> [*]
```

- Any stage before Deployed can move to **Rejected** or **Cancelled**.
- Moving back one stage, or reopening a Rejected or Cancelled application, needs Recruitment Manager or above and a written remark.
- One database function, `change_application_status`, checks permission and the allowed move, then updates the application and writes history together. Direct edits to the status column are refused.
- History stores application, previous status, new status, changed by, time, internal remarks and an optional message for the candidate. Candidates read a limited view without staff names or internal remarks.

### How this fits your real 10-step process

Your site describes BMET clearance, smart card, orientation and ticket between visa and departure. The eight statuses do not name them. Proposal: keep the eight statuses and add a checklist inside Visa Processing (visa issued, BMET registration, smart card, orientation, ticket). An application cannot move to Deployed until the required boxes are ticked. This adds one table, `application_checklist`.

## Duplicate and repeat applications (proposed rule)

- A candidate can hold one open application per job. A unique index enforces it.
- After **Cancelled**: may apply again at once while the job is open.
- After **Rejected**: may apply again to the same job after 90 days. The number is editable in System Settings.
- Each new attempt is a new record, linked to the earlier one. Old history is kept.

## Who can read what

| Data | Candidate | Viewer | Recruiter | Doc. Officer | Rec. Manager | Admin | Content Editor |
|---|---|---|---|---|---|---|---|
| Own profile, applications | Own only | – | – | – | – | – | – |
| Candidate profiles | – | Read | Read, edit assigned | Read | All | All | – |
| Passport details | Own only | – | Assigned only | Read, edit | All | All | – |
| Private documents | Own only | – | Assigned only | All | All | All | – |
| Internal notes | **Never** | – | Yes | Yes | All | All | – |
| Employers, job orders | – | Read | Read | – | All | All | – |
| Website content | Published | Published | Published | Published | Published | All | All |
| Users and roles | – | – | – | – | – | Staff below Admin | – |

Super Admin has every permission, and only a Super Admin can create an Admin or another Super Admin. Nobody can change their own role; the database refuses it. The last active Super Admin cannot be removed.
