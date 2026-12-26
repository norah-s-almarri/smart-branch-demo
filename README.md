# Smart Branch — community service desk

Independent interactive portfolio prototype by Norah Almarri. This fictional community desk demonstrates scheduling decisions without reproducing an employer's systems. All tickets and service names are invented.

![smart-branch-demo walkthrough](preview.png)

## Quick tour
Open index.html in a browser. No build or server required.

1. Reserve a workshop pass. The slot disappears from the visitor list and the staff schedule updates.
2. Check in the new ticket and watch the waiting count change. Complete it. The time stays occupied.
3. Cancel another booking to return the slot. Fill the day to see the fully booked state. Reset to restart.

## Design choices
A single in-memory Map keyed by time drives both views. A guard rejects invalid or occupied slots. Cancelled visits release capacity while completed visits remain on the schedule. The demo uses a simulated day and does not reference the device clock.

This is a front-end simulation, not a live booking service. The two views demonstrate interaction, not authorization. No identity fields, storage, analytics, third-party scripts, bank assets or backend connections are included. A production service would need authenticated roles, server-side concurrency controls and a retention policy.
