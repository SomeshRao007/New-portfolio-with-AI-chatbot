---
title: "Faciolock"
description: "Infrared face authentication for Linux via PAM, written in Rust with native KDE Plasma integration."
image: "/images/faciolock.png"
github: "https://github.com/SomeshRao007/Faciolock.git"
order: 1
draft: true
---

Typing a password for every `sudo` command gets old fast on a laptop whose IR camera was built for face login.

## The problem

A PAM module is loaded into processes running as root, like `sudo`, `su` and the login screen, so anything it does runs with full privileges. Howdy is the prior art for face login on Linux. I wanted one built like a platform component, with liveness checked before any face is matched.

## What I built

The key decision was to check liveness before any face is embedded or matched, and to do it without a neural network. The IR camera alternates emitter-lit and emitter-dark frames, and every pair must show real modulation, because one contaminated frame counts as evidence of an attack. Matching runs the other way: k of n frames must agree, so one blink does not fail the login.

- Rust, with pure-Rust ONNX inference through `tract`: YuNet for detection, SFace for recognition
- A socket-activated, sandboxed daemon that owns the camera, the models and the encrypted templates
- A minimal PAM module that only talks to the daemon over a Unix socket
- A KDE Plasma 6 settings page, plus SDDM and lock-screen greeters

## Where it landed

Faciolock builds into Debian packages for Debian- and Ubuntu-based systems and works at login, the SDDM greeter, the KDE lock screen, `sudo`, `su` and polkit. Every failure, from a stopped daemon to a refused match, falls through to the password prompt.

<!-- TODO(somesh): which laptop/IR camera you run it on, and whether you use it daily -->

Would you trust a camera with `sudo`, or only with the lock screen? [See the code on GitHub](https://github.com/SomeshRao007/Faciolock.git) or ask Jarvis how it works.
