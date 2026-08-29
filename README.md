# LivPath AI — Frontend

Voice-first, multilingual job-matching and career-guidance web app for blue‑collar and
informal‑sector workers in India. Users speak (or type) their details, get matched to
nearby jobs, discover roles they can grow into, apply with their saved profile, and track
each application.

> **Status:** Frontend prototype. All data is served by **mock services** in
> `src/services/`. There is no backend yet — this README is written to help the backend
> developer replace those mocks. See [Backend integration](#backend-integration).

---

## Tech stack

| | |
|---|---|
| Framework | React 19 + Vite 8 |
| Routing | react-router-dom 7 |
| Styling | Tailwind CSS 4 (`@tailwindcss/vite`) + design tokens in `src/index.css` |
| HTTP | axios (instance in `src/services/api.js`, **currently unused**) |
| Icons | Google Material Symbols (loaded in `index.html`) |
| Lint | oxlint |
| State | React Context (`src/context/`) — in memory, see notes |

---

## Getting started

```bash
# 1. install
npm install

# 2. run the dev server (http://localhost:5173)
npm run dev

# 3. production build / preview
npm run build
npm run preview

# 4. lint
npm run lint
```

### Environment

Create `.env.local` in the project root:

```
VITE_API_BASE_URL=http://localhost:3000
```

Used by `src/services/api.js` and `src/config/apiConfig.js`. Defaults to
`http://localhost:3000` if unset. (Nothing calls the real API yet.)

### Demo shortcuts (mock behaviour)

- **OTP:** the valid code is the **last 6 digits of the phone number** entered.
- **User detection:** always treated as a **new user** (`checkUser` returns
  `isExistingUser: false`) → goes through the full onboarding.
- **Certificate:** any uploaded/scanned file "verifies" successfully after ~2s.
- **Voice:** the mic returns a canned transcript after 3s; parsing returns fixed fields.

---

## Project structure

```
src/
  main.jsx, App.jsx           App shell + providers + router
  index.css                   Tailwind theme tokens + custom utilities/animations
  config/
    apiConfig.js               VITE_API_BASE_URL wrapper
    routes.js                  (stub) API path fragments
  context/
    AuthContext.jsx            user, phoneData, profileData   (in memory)
    ProfileContext.jsx         profile                        (in memory, mostly unused)
    LanguageContext.jsx        language                       (persisted to localStorage)
  routes/
    AppRoutes.jsx              all route definitions (two layout groups)
    ProtectedRoute.jsx         (currently unused)
  components/
    layout/                    NavShell, Header, MainNavigation, OnboardingLayout,
                               MainAppLayout, BottomWaves, OnboardingStepper, BackgroundDecor
    language/                  LanguageSelector, LanguageWelcomeModal
    voice/  jobs/  applications/  profile/  common/   (feature components; some are stubs)
  pages/
    Home/  Auth/  Certificate/  Profile/  Jobs/  Applications/
  services/                   >>> MOCK API LAYER — replace these <<<
    api.js  authService.js  profileService.js  certificateService.js
    jobService.js  applicationService.js  voiceService.js
  data/
    mockData.js                seed jobs dataset
    mockApplications.js / mockJobs.js  (legacy stubs)
  utils/
    jobMatchUtils.js           skill match + qualification-gap logic
    formatters.js  helpers.js  constants.js
  translations/                en (complete), hi + ta (partial); t() falls back to en
```

---

## Application flow & routes

The app has **two experiences**, each with its own layout wrapper:

### 1. Onboarding (`OnboardingLayout` — guided top header, `OnboardingStepper`)

```
/                        Homepage
/auth/phone              Phone entry            -> sendOTP
/auth/otp                OTP verification       -> verifyOTP
/auth/user-detection     New vs existing user   -> checkUser
                           existing -> /job-matching
                           new      -> /certificate-verification
/certificate-verification  Community certificate -> verifyCertificate   (stepper: 2/5)
/personal-details        Voice/manual personal details -> savePersonalDetails (stepper 3/5)
/job-preferences         Voice/manual work preferences -> saveJobPreferences  (stepper 4/5)
/profile-setup-complete  Summary + "Find Jobs for Me" -> /job-matching         (stepper 5/5)
```

### 2. Main experience (`MainAppLayout` — persistent `MainNavigation`: Jobs / My Applications / My Profile)

```
/job-matching                       Skill-matched recommendations   -> getMatchedJobs
/jobs                                Listing: "Matches" | "Discover" tabs, search, filters
                                       -> getJobs({ tab, query, workType })
/jobs/:jobId                         Job details + "skills to build" gap  -> getJobById
/application/review/:jobId           Review application               -> getJobById
/application/success/:applicationId  Submitted confirmation           -> submitApplication (on prev page)
/applications                        My applications list             -> getMyApplications
/applications/:applicationId         Application status + timeline    -> getApplicationById
/profile                             Profile hub; "Edit" opens the onboarding
                                     pages in edit mode (route state { mode: 'edit' }),
                                     which then return to /profile on save.
```

### Key user journeys

- **New user:** `/` → phone → otp → user-detection → certificate → personal-details →
  job-preferences → profile-setup-complete → `/job-matching`
- **Existing user:** `/` → phone → otp → user-detection → `/job-matching`
- **Apply:** `/jobs/:id` → `/application/review/:id` → confirm → `/application/success/:appId`
  → "Track My Application" → `/applications` → "View Status" → `/applications/:appId`
- **Edit profile:** `/profile` → "Edit …" → `/personal-details` (or `/job-preferences`,
  `/certificate-verification`) with `state.mode === 'edit'` → save → back to `/profile`

---

## Backend integration

### How the frontend talks to the backend today

It **doesn't**. Every `src/services/*.js` file returns hard-coded data with a `setTimeout`
delay. `src/services/api.js` creates an axios instance (`baseURL = VITE_API_BASE_URL`) but
nothing imports it.

**To wire up a real backend:**

1. Add a request interceptor in `src/services/api.js` that attaches the auth token
   (`Authorization: Bearer <token>`).
2. Store the token returned by `verifyOTP` (currently thrown away). Suggested key:
   `localStorage['livpath.token']`.
3. Replace each mock function body with an `api.get/post/put` call **keeping the same
   function signature and return shape** — the pages depend on those shapes.
4. Move matching / ranking / timeline logic server-side (it currently lives in
   `src/utils/jobMatchUtils.js` and `src/services/*`).

### Service contract

Return shapes below are what the UI currently expects. Endpoint paths are suggestions.

#### Auth — `src/services/authService.js`

| Function | Called with | Returns | Suggested endpoint |
|---|---|---|---|
| `sendOTP(phone)` | `"9876543210"` | `{ success: true }` | `POST /auth/otp/send` `{ phone }` |
| `verifyOTP(phoneData, otp)` | `{ countryCode:"+91", number:"9876543210" }`, `"543210"` | `{ success:true, token }` **or throw** `Error` on bad code | `POST /auth/otp/verify` `{ phone, otp }` → `{ token, isExistingUser }` |
| `checkUser(phone)` | `"9876543210"` | `{ isExistingUser: boolean }` | fold into verify response, or `GET /users/exists?phone=` |

Mock rule for `verifyOTP`: `otp` must equal the last 6 digits of `phoneData.number`.

#### Certificate — `src/services/certificateService.js`

| Function | Called with | Returns | Suggested endpoint |
|---|---|---|---|
| `verifyCertificate(file)` | `File` (image/pdf) | `{ success:true, status:'verified', data:{ verifiedAt } }` — may `throw` to show the error state | `POST /profile/certificate` (multipart) |

#### Profile — `src/services/profileService.js`

| Function | Called with | Returns | Suggested endpoint |
|---|---|---|---|
| `getProfile()` | – | `Profile` object | `GET /profile` |
| `savePersonalDetails(data)` | `PersonalDetails` | `{ success:true }` | `PUT /profile/personal` |
| `saveJobPreferences(data)` | `JobPreferences` | `{ success:true }` | `PUT /profile/preferences` |
| `updateProfile(data)` | partial `Profile` | `{ success:true }` | `PUT /profile` |

> Today the pages ALSO keep the profile in `AuthContext.profileData` and the service
> calls are fire-and-forget. The backend must persist these and return them from
> `getProfile()` so a refresh / new device rehydrates the user.

#### Jobs — `src/services/jobService.js`

| Function | Called with | Returns | Suggested endpoint |
|---|---|---|---|
| `getMatchedJobs(profileData)` | profile | `{ success, jobs: Job[], totalMatches }` | `GET /jobs/matches` |
| `getDiscoverJobs(profileData)` | profile | `{ success, jobs: Job[], total }` | `GET /jobs/discover` |
| `getJobs({ tab, query, workType }, profileData)` | `tab: 'matches'\|'discover'`, `query: string`, `workType: 'All'\|'Full-time'\|'Part-time'\|'Temporary'` | `{ success, jobs: Job[], total, tab }` | `GET /jobs?tab=&q=&workType=` |
| `getJobById(id)` | `"job-1"` | `{ success:true, job: Job }` or `{ success:false, error }` | `GET /jobs/:id` |

Matching definitions currently used (move server-side, keyed off the authed user):
- **matches** = jobs sharing ≥1 skill with the user (fallback: `category === 'match'`)
- **discover** = jobs with 0 shared skills, sorted by `demandLevel`

#### Applications — `src/services/applicationService.js`

| Function | Called with | Returns | Suggested endpoint |
|---|---|---|---|
| `submitApplication(data)` | `{ jobId, jobTitle, company, location, workType, profileId, applicant:{...}, preferences:{...} }` | `{ success:true, applicationId, status:'submitted' }` | `POST /applications` |
| `getMyApplications()` | – | `{ success:true, applications: Application[] }` | `GET /applications` |
| `getApplicationById(id)` | `"APP-101"` | `{ success:true, application: Application & { timeline: TimelineStep[], nextStep: string } }` or `{ success:false }` | `GET /applications/:id` |

- Currently `submitApplication` persists to `localStorage['livpath.applications']` and
  `getMyApplications` merges that with 3 seed rows. **Replace with real persistence.**
- `timeline` and `nextStep` are derived on the client from `status`
  (`src/services/applicationService.js`). The backend should return real timeline events
  (stage, label, description, date, done/current).
- `status` enum: `submitted | under_review | interview | selected | not_selected`.

#### Voice — `src/services/voiceService.js`

Speech‑to‑text / text‑to‑speech should stay **in the browser** (Web Speech API). Only the
*parsing* of a transcript into structured fields is a backend/NLP candidate:

| Function | Called with | Returns | Suggested endpoint |
|---|---|---|---|
| `startListening(onTranscript, onError, onEnd)` | callbacks | returns a `stop()` fn; fires `onTranscript(text)` | browser only |
| `processTranscript(transcript)` | `string` | `PersonalDetails` fields | `POST /voice/parse-personal` `{ transcript, language }` |
| `processJobPreferencesTranscript(transcript)` | `string` | `JobPreferences` fields | `POST /voice/parse-preferences` `{ transcript, language }` |

### Data models

```jsonc
// PhoneData (client-only)
{ "countryCode": "+91", "number": "9876543210" }

// PersonalDetails
{ "fullName": "", "age": "", "dob": "", "gender": "female|male|other",
  "location": "", "education": "school|diploma|ug|pg" }

// JobPreferences
{ "skills": ["Tailoring"], "workType": "Full-time|Part-time|Temporary|Any",
  "locationType": "Near me|Within my district|Anywhere|Specific",
  "specificLocation": "", "hasExperience": false, "experienceDescription": "" }

// Profile  (getProfile response)
{ ...PersonalDetails, "jobPreferences": JobPreferences,
  "certificateVerified": true }

// Job   (see src/data/mockData.js for the full seed set)
{ "id": "job-1", "title": "Senior Tailor", "company": "Salem Textiles Ltd.",
  "location": "Salem", "latitude": 11.6643, "longitude": 78.146,
  "workType": "Full-time", "salary": "₹15,000 – ₹20,000/mo", "icon": "cut",
  "badges": [{ "text": "", "icon": "", "color": "" }],
  "skillsRequired": ["Tailoring", "Stitching"],
  "category": "match|discover",
  "qualifications": ["ITI in Electrician"],
  "trainingAvailable": true, "trainingNote": "Free 3-week training.",
  "demandLevel": "high|medium|low",
  "description": "", "requirements": ["", ""] }

// Application
{ "applicationId": "APP-101", "jobId": "job-4", "jobTitle": "", "company": "",
  "location": "", "workType": "", "status": "submitted", "appliedAt": "ISO-8601" }

// TimelineStep  (returned inside getApplicationById)
{ "stage": "submitted|under_review|interview|decision", "label": "", "desc": "",
  "icon": "", "done": true, "current": false, "tone": "neutral|positive|negative",
  "date": "ISO-8601 | null" }
```

### Client storage currently in use

| Key | Purpose | Backend action |
|---|---|---|
| `livpath-language-selected` | UI language choice | keep client-side |
| `livpath.applications` | submitted applications | **replace** with `POST/GET /applications` |
| _(none yet)_ `livpath.token` | suggested auth token store | add on `verifyOTP` |

`AuthContext` (`user`, `phoneData`, `profileData`) and `ProfileContext` are **in memory
only** — they are lost on refresh. Once the backend + token exist, rehydrate them from
`GET /profile` on app load.

---

## What's done vs. what's mocked vs. what's left

### Done (frontend)

- Full onboarding flow with a shared 5‑step `OnboardingStepper`
- Two-experience route architecture (onboarding vs. main) with shared premium header
  (`NavShell`) and one global footer (`BottomWaves`)
- Job Matching (recommendations), **Job Listings** with Matches/Discover tabs + search +
  work-type filter, Job Details with a **"skills & qualifications to build"** gap section
- Apply flow: review → confirm → success → My Applications → **Application Status** with a
  progress timeline and "what to do next"
- My Profile hub; onboarding pages reused in "edit mode" (return to `/profile` on save)
- i18n scaffold (`t()` helper, `en` complete)
- Persistence of submitted applications via `localStorage` (stopgap)

### Mocked (needs backend)

- Auth / OTP / user detection
- Certificate verification
- Profile read & write (persistence)
- Jobs: matching, discover, search, detail
- Applications: submit, list, status/timeline
- Transcript → structured-fields parsing

### Not started

- Real speech recognition / TTS (Web Speech API) — mic + "Listen" buttons are simulated
- Auth token storage + axios interceptor
- Complete `hi` / `ta` translations (partial)
- Form validation with inline errors on onboarding steps
- Route guards for deep-linking mid-flow (e.g. `/job-preferences` with no profile)
- Trust & safety (verified-employer badges), notifications, save/bookmark jobs
- Cleanup: stub components (`JobCard`, `JobList`, `JobDetailsCard`,
  `ApplicationStatusBadge`, `ApplicationReview`) and legacy `data/mockJobs.js`,
  `data/mockApplications.js`
