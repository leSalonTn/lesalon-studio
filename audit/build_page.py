#!/usr/bin/env python3
"""Build the v1 screen-audit artifact page from screens/v1/manifest.json.
Run: python3 design/audit/build_page.py   → writes design/audit/v1/index.html
"""
import json, pathlib

ROOT = pathlib.Path(__file__).parent / "v1"
manifest = json.load(open(ROOT / "manifest.json"))

# v2 fate of every v1 screen, from .claude/v2-domain.md (one app, solo barber, no staff/coupons/CIN).
PLAN = {
 "C1": ("redesign", "Client home"), "C2": ("redesign", "My bookings"), "C3": ("redesign", "Favorites"),
 "C4": ("redesign", "Profile & settings"), "C5": ("redesign", "Onboarding (shared)"), "C6": ("redesign", "Sign in: Google / Apple / email"),
 "C7": ("redesign", "Create account"), "C8": ("later", "Phone OTP via WhatsApp comes later"), "C9": ("redesign", "Forgot password (email)"),
 "C10": ("redesign", "New password"), "C11": ("redesign", "Language in settings"), "C12": ("redesign", "Pick location"),
 "C13": ("merge", "Becomes the discovery map"), "C14": ("redesign", "Edit profile"), "C15": ("merge", "Into search & discovery"),
 "C16": ("merge", "Category filter in search"), "C17": ("drop", "No staff in v2"), "C18": ("merge", "Into the salon page"),
 "C19": ("redesign", "Service picker"), "C20": ("redesign", "Slot picker (no employee choice)"), "C21": ("drop", "Contact comes from profile"),
 "C22": ("redesign", "Request summary (no coupon)"), "C23": ("redesign", "Request sent"), "C24": ("redesign", "Change password"),
 "C25": ("redesign", "Join queue (no barber choice)"), "C26": ("redesign", "Queue position live"), "C27": ("merge", "Into queue position screen"),
 "C28": ("redesign", "Booking detail + review"),
 "B1": ("merge", "One shared onboarding"), "B2": ("merge", "One shared sign in"), "B3": ("merge", "One shared sign up"),
 "B4": ("later", "Phone OTP later"), "B5": ("merge", "Shared"), "B6": ("merge", "Shared"), "B7": ("merge", "Shared settings"),
 "B8": ("drop", "No invitations"), "B9": ("drop", "No employees"), "B10": ("merge", "Shared profile"), "B11": ("merge", "Shared"),
 "B12": ("drop", "No CIN upload"), "B13": ("drop", "No employees"), "B14": ("drop", "No employees"), "B15": ("drop", "No employees"),
 "B16": ("drop", "No employees"), "B17": ("drop", "No employees"), "B18": ("drop", "No employees"), "B19": ("drop", "No employees"),
 "B20": ("drop", "No employees"), "B21": ("drop", "One salon per account"), "B22": ("merge", "Shared"),
 "B23": ("redesign", "Live queue: call / start / finish"), "B24": ("redesign", "Salon dashboard + earnings"),
 "B25": ("redesign", "Salon profile & share link"), "B26": ("drop", "No employees"), "B27": ("drop", "No invitations"),
 "B28": ("redesign", "Weekly hours + day exceptions"), "B29": ("redesign", "Add / edit service"), "B30": ("redesign", "Services list"),
 "B31": ("redesign", "Salon reviews"), "B32": ("merge", "Share code shown in salon profile"),
 "B33": ("merge", "Appointments / queue toggles in settings"), "B34": ("redesign", "Agenda: accept / decline, overlap warning"),
}
# Count implemented app screens only. Keep v1 capture state independent.
BUILT = {
    "C2": "Timeline C with Upcoming, History, booking status, sign-in and empty states.",
    "C22": "Appointment ticket B with services, total, contact check, native date picker, available times and request submission.",
    "C23": "Request sent with appointment summary and pending barber response. The sent screen was seen on iPhone and the pending request was loaded in My bookings.",
    "C4": "Profile A with guest sign-in, personal details, language settings, sharing, legal links and sign-out confirmation.",
    "C1": "Browse nearby salons, search by name or city and filter availability.",
    "C5": "Choose Find a barber or I run a salon on the welcome screen.",
    "C6": "Sign in with Google or email, plus Apple on iOS.",
    "C7": "Create an account with a name, email and password, then verify by email.",
    "C9": "Request a six-digit password reset code by email.",
    "C10": "Enter the recovery code and set a new password.",
    "C19": "Select multiple services and see the total price and duration.",
    "C20": "Pick a day and time or jump to the next available slot.",
    "C25": "Join the walk-in queue with services and a contact number (timeline B). Verified on iPhone and the Android emulator.",
    "B23": "Walk-ins screen: chair card with call and no-show, waiting list with call, remove (confirm sheet) and long-press or grip drag to reorder, walk-in form prefilled \u201cClient N\u201d, Next with 5 s undo, native Pause switch, live updates. Tested live on Android; Ayoub checked it on iPhone.",
    "B24": "Today tab (design A): next appointment, walk-ins card, later-today timeline with same-time grouping, earnings today / this month, link to Demandes, empty day with invite, closed day with \u201cOuvrir le salon\u201d. Tested on Android and Ayoub\u2019s iPhone.",
    "B34": "Requests inbox (design D): day timeline, same-time requests grouped on one rail, overlap warning and accept-anyway sheet with a mini plan, decline confirm, live updates, invite share on the empty state. Tested live on Android and on Ayoub\u2019s iPhone.",
    "C26": "Live queue position via Supabase Realtime with step times (\u201c18:33 \u00b7 il y a 5 min\u201d), leave confirmation, and a push on every position drop and when called. Verified on iPhone and the Android emulator.",
}
PARTIAL = {
    "B28": "Weekly hours (list \u2192 day editor, native 24 h pickers, lunch \u201cr\u00e9ouverture\u201d) and open-today from the closed Today screen. Closing a day, blocking hours and an entry from the Salon tab are pending.",
    "C28": "Booking details, service snapshots and cancellation before start are built. Post-visit reviews remain pending.",
    "C12": "Nearby search uses the phone’s location. Manual location selection is pending.",
}
NEW_V2 = [
 ("Open my salon", "Client → salon owner on the same account"),
 ("Booking requests inbox", "Built: accept / decline, overlap warning and accept-anyway sheet, same-time grouping."),
 ("Add booking by hand", "Name + phone for clients without the app"),
 ("Add walk-in", "Built: name prefilled \u201cClient N\u201d, services, optional phone."),
 ("Day exceptions", "Partial: \u201cOuvrir le salon\u201d opens a closed day (today only). Closing a day and blocking hours from the app are pending."),
 ("Push notifications", "Built: APNs (iOS) + FCM (Android) through the push-sender Edge Function, fr/ar/en messages, tap opens the queue or booking. Verified on iPhone and Android."),
 ("Automatic rules", "Built: queue Next (one tap finishes and calls), nightly queue reset, accepted bookings complete at end + 15 min."),
 ("Barber walk-ins screen", "Built (B23): Next with undo, drag to reorder, remove, no-show, Pause. Native sheets everywhere in salon mode."),
 ("Mode switch", "Partial: salon tabs follow the salon\u2019s services (walk-ins only: Sans RDV + Salon; appointments only: Aujourd\u2019hui, Demandes, Salon). Salon tab is still a placeholder."),
 ("Search & map", "Nearby and name or city search work. Map, category and code lookup are pending."),
]
BUGS = [
 ("Crash on launch", "Client Home rendered a component renamed in refactor de6fac6 (Apr 2026). Same stale line in My orders, Favorites, Profile."),
 ("Crash on sign in", "Providers sat beside the screens instead of around them after de6fac6 (useConfirmation outside its provider)."),
 ("Forgot password does nothing", "Client: the link on Sign in has no effect."),
 ("Hidden booking rule", "A client in any queue can't book, with a confusing error (409)."),
 ("Fake rating", "Booking forms show a hardcoded 4.8 / 120 reviews."),
 ("Language mix", "French, English and Arabic strings mixed on the same screens and in API errors."),
 ("Broken barber routes", "Barber app calls /barbers/my-employees and /barbers/stats, which don't exist."),
 ("Salon code gate", "Says 6 digits, opens a numeric keypad, but codes are letters + digits (ELEG01)."),
 ("Placeholder text", "Lorem ipsum on the barber sign-up screen; several screens have no back button."),
 ("Backend", "Old migrations can't build a fresh DB; synchronize:true rewrote the prod schema on every boot."),
]

items = []
for e in manifest:
    plan = PLAN.get(e["id"], ("modal", "Dialog / state")) if not e["id"].startswith("M") else ("modal", "Dialog / state")
    if plan[0] == "redesign":
        e["progress"] = "built" if e["id"] in BUILT else "partial" if e["id"] in PARTIAL else "pending"
        e["detail"] = BUILT.get(e["id"]) or PARTIAL.get(e["id"])
    cf = next((f"web/{x.name}" for x in (ROOT / "web").glob(f"{e['id']}-*-v1crash.jpg")), None)
    items.append({**e, "plan": plan[0], "plan_note": plan[1], "crash_file": cf})

data = json.dumps({"items": items, "new": NEW_V2, "bugs": BUGS,
                   "date": "2026-12-12", "updated": "14 Dec 2026"}, ensure_ascii=False).replace("</", "<\\/")

page = (pathlib.Path(__file__).parent / "template.html").read_text().replace("/*DATA*/null", data)
(ROOT / "index.html").write_text(page)
print("wrote", ROOT / "index.html", len(items), "items")
