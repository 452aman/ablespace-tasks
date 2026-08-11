# AbleSpace — Caseload / Take Data Screen Walkthrough

## What this screen does

The **Caseload** screen is the central hub for a special education service provider (therapist, speech-language pathologist, etc.) to manage their student caseload. It shows every student they're responsible for, their IEP and evaluation deadlines, who else works with them, and gives quick access to logging session data.

## Screen breakdown

### Tabs: Students (15) / Groups (12) / Unassigned (39)
- **Students** — individual students assigned to this provider
- **Groups** — students grouped for co-treatment sessions
- **Unassigned** — students in the system who haven't been assigned to a provider yet (39 here — this is a meaningful alert; a large unassigned count signals admin action is needed)

### Columns in the student table

| Column | What it means |
|---|---|
| Full Name | Clickable — opens the student's full profile |
| Last Name | Sortable secondary identifier |
| IEP Due | When the Individualized Education Program expires and needs renewal |
| Eval Due | When the next evaluation is due |
| Collaborators | Avatar stack of all providers working with this student (click to see who) |
| Service Time | How many minutes per week this student receives services (e.g. "OT - 30mins/Wk") |
| School | Which school the student attends |
| Actions | **Take Data** button + overflow menu (⋮) |

### The "Take Data" button
This is the primary workflow trigger. Clicking it opens a data collection flow where the provider logs what happened in a session — goals worked on, student performance, notes. This is the core compliance workflow: session data feeds into progress reports and IEP documentation.

### Top-right controls
- **AI button** — likely AI-assisted summary or goal suggestion
- **Bell** — notifications (IEP deadlines, upcoming evaluations)
- **Grid / List toggle** — switch between table and card view
- **Add Student** — add a new student to the caseload
- **⋮ menu** — bulk actions, export, filters

---

## UX/UI Improvements I'd suggest

### 1. Deadline urgency at a glance
IEP Due and Eval Due dates are plain text. A date like "11/06/2024" means nothing without context. **Fix:** colour-code by urgency — red for overdue, amber for due within 30 days, green for safe. Add a sort-by-urgency button so the most at-risk students surface immediately.

### 2. The "Unassigned (39)" tab needs an alert state
39 unassigned students is a significant number. Currently it looks the same as the other tabs. **Fix:** show the tab in amber/red with a warning icon when unassigned count exceeds a threshold, so it doesn't get overlooked.

### 3. Service Time is ambiguous
"OT - 30mins/Wk, Spe" is truncated. A provider can't tell if a student is getting the full mandated minutes just from this column. **Fix:** show a progress bar or a "delivered vs mandated" ratio (e.g. 24/30 mins this week) so providers can spot under-service at a glance without drilling into each student.

### 4. Collaborator avatars need a tooltip
The avatar stack (G, J, C, +3) shows who's involved but hovering over it should show names + roles. Currently you'd have to click through to find out if the collaborator is an OT, SLP, or aide. **Fix:** tooltip on hover showing "Jane (OT), Carlos (SLP), +3 more."

### 5. Bulk "Take Data" for group sessions
If a provider runs a group session with 5 students, they currently have to click "Take Data" 5 separate times. **Fix:** checkboxes + "Take Data for selected (5)" bulk action so one session log can cover all students in a group with shared notes and individual performance ratings.

### 6. "Take Data" button is visually heavy
Every row has a solid-filled "Take Data" button competing for attention with everything else. For students whose session is done for the day, the button should visually de-emphasise. **Fix:** "Data logged today" state — replace the button with a green checkmark + "Logged" label, and show "Take Data" only for students who haven't had a session today.

### 7. Quick filters are missing
There's a search bar but no quick-filter chips for common queries like "Overdue IEP", "No session today", "My school only". **Fix:** add 3-4 filter chips above the table that are one-click refinements — the most common workflows shouldn't require typing.
