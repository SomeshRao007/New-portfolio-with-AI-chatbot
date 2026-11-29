---
title: "Spend Track"
description: "Android App made using Kotlin"
image: "/images/Logo 500x500 px.jpeg"
github: "https://github.com/SomeshRao007/Spend-Track.git"
order: 12
draft: true
---

Where did the money go this month? Spend Track is my Android app for answering that question.

## The problem

Answering it takes more than a running total. Every expense and income entry needs a category and a date, the record has to be readable over any stretch of time, and the numbers need a way off the phone.

## What I built

Each transaction records a type, title, amount, date, note and one of 10 expense or 5 income categories, saved under the signed-in user's account. To list the newest entries first, every record also stores its date as a negative number, and the list is ordered by that field. An account screen charts income against expenses, with the net amount, for any date range, and an export screen writes a range to an `.xls` file in Downloads.

- Kotlin on Android, minimum SDK 23
- Firebase Authentication, with email or Google sign-in
- Firebase Realtime Database
- MPAndroidChart for the charts
- Apache POI for the export

## Where it landed

Version 1.0 ships as `Spendtrack.apk` in the repository root. There is no offline database, so the save button locks after one tap to stop duplicate entries when the network drops.

<!-- TODO(somesh): whether you use Spend Track day to day -->

Would you track every expense in one place, or only the big ones? [See the code on GitHub](https://github.com/SomeshRao007/Spend-Track.git) or ask Jarvis how it works.
