/* ==========================================================================
   PRMC IM Resource Hub — links-config.js
   --------------------------------------------------------------------------
   This is the ONLY file you need to edit to update the site. No build step.

   HOW TO ADD A REAL LINK
   1. Find the link below by its "label".
   2. Paste the full address into  url:  (it must start with https://).
   3. Save. Refresh the page. The "Pending" pill disappears and the link
      opens in a new tab.

   A link with url: "" is treated as PENDING: it shows a "Pending" pill and
   clicking it shows a small notice instead of jumping anywhere.

   A link with  view: "block-schedule"  opens the in-hub Block & Rotation
   Schedule page (see blockSchedule below) instead of an outside address.

   "badge" is an optional small tag shown on the right (e.g. "Passcode").
   Keep this file free of patient information and resident personal data.
   ========================================================================== */

window.HUB_CONFIG = {
  siteName: "PRMC IM Resource Hub",
  programName: "PRMC Internal Medicine Residency",

  /* ------------------------------------------------------------------------
     SITE PASSCODE (site-wide gate)
     Change the value between the quotes to set a new site passcode.
     Visitors must enter it once per browser tab before seeing the hub.
     NOTE: On static hosting like GitHub Pages this is a client-side
     convenience gate only — anyone who views the page source can see the
     value. Do not rely on it to protect sensitive data. No PHI is stored
     on this page.
     ------------------------------------------------------------------------ */
  sitePasscode: "Dr. Doug Dino",

  /* ------------------------------------------------------------------------
     BLOCK & ROTATION SCHEDULE (in-hub page, opens at #block-schedule)
     - calendars: one entry per Google Calendar to show. If you list more
       than one, a calendar switcher dropdown appears automatically.
       The first entry is the one shown first.
         id          the calendar ID (for a main calendar this is the email)
         name        label shown on the page
         description short line under the name
         color       hex colour of the calendar in the embed
         openUrl     optional. Overrides the "Open in Google Calendar" link.
     - visibility: "private" or "public". Set "public" ONLY after the
       calendar is shared publicly in Google Calendar settings. While
       "private", the page opens on the Local Preview tab and explains
       that the live calendar needs a Google sign-in with access.
     - defaultTab: "live" or "snapshot" (blank = follow visibility)
     - defaultView: MONTH, WEEK, or AGENDA
     The snapshot tab reads schedule-snapshot.js (titles, dates and times
     only — no locations, links, names or notes).
     ------------------------------------------------------------------------ */
  blockSchedule: {
    title: "Block & Rotation Schedule",
    timezone: "America/Los_Angeles",
    visibility: "private",
    defaultTab: "",
    defaultView: "MONTH",
    calendars: [
      {
        id: "prmcimchiefs@gmail.com",
        name: "MainCal",
        description: "PRMC IM program calendar",
        color: "#2563eb",
        openUrl: "https://calendar.google.com/calendar/u/0/r?cid=prmcimchiefs%40gmail.com"
      },
      {
        id: "ec6f3defa1d2508b1a1fe3213f7d5220da69704d03a998cd5cc116223e46ad0a@group.calendar.google.com",
        name: "ICU",
        description: "ICU rotation",
        color: "#dc2626",
        openUrl: "https://calendar.google.com/calendar/u/0/r?cid=ec6f3defa1d2508b1a1fe3213f7d5220da69704d03a998cd5cc116223e46ad0a%40group.calendar.google.com"
      },
      {
        id: "59799fe322bea52feaf41c74ec2ff4903c49d9d2f1b5f3fba71be106954dc6cb@group.calendar.google.com",
        name: "Wards",
        description: "Teams, long/short call, sign-outs, nights",
        color: "#ea580c",
        openUrl: "https://calendar.google.com/calendar/u/0/r?cid=59799fe322bea52feaf41c74ec2ff4903c49d9d2f1b5f3fba71be106954dc6cb%40group.calendar.google.com"
      },
      {
        id: "102f717a716807ac211be936edea5451dfee6b576c3f8efdfde63a99414528c8@group.calendar.google.com",
        name: "Jeopardy",
        description: "Jeopardy coverage",
        color: "#ca8a04",
        openUrl: "https://calendar.google.com/calendar/u/0/r?cid=102f717a716807ac211be936edea5451dfee6b576c3f8efdfde63a99414528c8%40group.calendar.google.com"
      },
      {
        id: "f324743cfd67956060651c144dd4b5d5d3e44adf4942ccf35bdfa887fcec889c@group.calendar.google.com",
        name: "Consults",
        description: "Consult rotations",
        color: "#16a34a",
        openUrl: "https://calendar.google.com/calendar/u/0/r?cid=f324743cfd67956060651c144dd4b5d5d3e44adf4942ccf35bdfa887fcec889c%40group.calendar.google.com"
      },
      {
        id: "b44680487db86b4c33c31463009782b52800b5c78ecb418137e443be7b6ccfb5@group.calendar.google.com",
        name: "PRMC IM",
        description: "PRMC IM residency calendar",
        color: "#7c3aed",
        openUrl: "https://calendar.google.com/calendar/u/0/r?cid=b44680487db86b4c33c31463009782b52800b5c78ecb418137e443be7b6ccfb5%40group.calendar.google.com"
      },
      {
        id: "534f3997dedc267da097f61e9209c224b87f9779f13d52758cca3e4d98d55a06@group.calendar.google.com",
        name: "Integrated IM Calendar",
        description: "Integrated internal medicine calendar",
        color: "#0d9488",
        openUrl: "https://calendar.google.com/calendar/u/0/r?cid=534f3997dedc267da097f61e9209c224b87f9779f13d52758cca3e4d98d55a06%40group.calendar.google.com"
      }
    ]
  },

  /* Top announcement bar. Set text: "" to hide the bar. */
  announcement: {
    tag: "New",
    text: "Winter didactics & Mini Med schedule posted — see Education below",
    // Optional: category id to jump to when clicked ("" = not clickable)
    jumpTo: "education"
  },

  /* Hero buttons. Leave url "" while pending. */
  hero: {
    kicker: "Welcome · Palmdale Regional Medical Center",
    // Hero secondary button. "jumpTo" scrolls to a category id (e.g. "education").
    // To link out instead, set url: "https://..." and remove jumpTo.
    secondaryButton: { label: "View announcements", jumpTo: "education", url: "" }
  },

  /* "Quick links" button (navbar) opens a modal with these. Same rules as above. */
  quickLinks: [
    { label: "Block & Rotation Schedule", view: "block-schedule", description: "Block, call & clinic schedules" },
    { label: "New Innovations",            url: "", description: "Evaluations, duty hours, policies" },
    { label: "Time-off request",           url: "", description: "Vacation & leave requests" },
    { label: "Sick day reporting",         url: "", description: "Report an absence" },
    { label: "Didactics library",          url: "", description: "Lectures & recordings" },
    { label: "Chiefs shared drive",        url: "", description: "Program documents" }
  ],

  /* The six category cards. "icon" must be one of:
     calendar | book | file | cap | heart | people
     "tone" picks the badge colour: blue | purple | teal | amber | rose | slate */
  categories: [
    {
      id: "schedules", title: "Schedules", icon: "calendar", tone: "blue",
      links: [
        { label: "Block & Rotation Schedule", view: "block-schedule", description: "Who is on which rotation" },
        { label: "Call & Jeopardy Calendar",  url: "", description: "Call and jeopardy coverage" },
        { label: "Clinic & Continuity Templates", url: "", description: "Clinic half-day templates" }
      ]
    },
    {
      id: "policies", title: "Policies", icon: "book", tone: "purple",
      links: [
        { label: "New Innovations Policies & Procedures", url: "", description: "Policy and procedure documents" },
        { label: "Program Handbook & Leave Policy",       url: "", description: "Handbook, vacation and leave" },
        { label: "Duty Hours & Fatigue Guidelines",       url: "", description: "Duty hour rules and fatigue guidance" }
      ]
    },
    {
      id: "forms", title: "Forms", icon: "file", tone: "teal",
      links: [
        { label: "Time-Off & Vacation Request", url: "", description: "Request vacation or time off" },
        { label: "Sick Day Reporting",          url: "", description: "Report a sick day (name and date only)" },
        { label: "Conference & Travel Request", url: "", description: "Conference and travel approval" }
      ]
    },
    {
      id: "education", title: "Education", icon: "cap", tone: "amber",
      links: [
        { label: "Didactics & Lecture Library",  url: "", description: "Lecture schedule and recordings" },
        { label: "Mini Med Outreach Schedule",   url: "", description: "Community outreach sessions" },
        { label: "Board Review & Journal Club",  url: "", description: "Board prep and journal club" }
      ]
    },
    {
      id: "wellness", title: "Wellness", icon: "heart", tone: "rose",
      links: [
        { label: "Wellness Events & Half-Days",     url: "", description: "Wellness half-days and retreat" },
        { label: "Resident Support & EAP Resources", url: "", description: "Confidential support resources" },
        { label: "Mentorship & Peer Support",       url: "", description: "Mentors and peer support" }
      ]
    },
    {
      id: "directory", title: "Directory", icon: "people", tone: "slate",
      links: [
        { label: "Chief Residents & Program Leadership", url: "", description: "Who to contact in the program" },
        { label: "Faculty & Attending Contacts",         url: "", description: "Faculty and attending directory" },
        { label: "Chiefs Shared Drive",                  url: "", description: "Shared program documents" }
      ]
    }
  ],

  footer: "PRMC Internal Medicine Residency · Draft preview — update links and the site passcode in links-config.js."
};
