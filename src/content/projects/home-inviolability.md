---
title: "Home Inviolability"
description: "A security system"
image: "/images/lock .png"
github: "https://github.com/SomeshRao007/Home-inviolability.git"
order: 15
draft: true
---

I wired a PIR sensor to pin D6 of a NodeMCU, and on its own it could do one thing: switch the board's built-in LED when something moved.

## The problem

An LED on the board only warns someone standing next to it. A home security system has to get the reading to a person who is away, either as a value they can check or as an alert on their phone.

## What I built

The key decision was to let the NodeMCU join Wi-Fi itself and send every reading to a cloud service, so a detection leaves the house instead of stopping at the LED. I wrote two sketches for this. One publishes the PIR value, 1 or 0, to an Adafruit IO feed named `motion` over MQTT on every pass of its loop. The other uses Blynk: once a second it checks the PIR and an infrared sensor, and sends a push notification naming whichever one detected an intruder.

- NodeMCU (ESP8266) running Arduino sketches
- PIR sensor, plus an infrared sensor in the Blynk version
- Adafruit IO over MQTT on port 1883
- Blynk app with push notifications

## Where it landed

The two sketches live in their own folders, `PIR-HOME_SECURITY` and `PIR-HOME_SECURITY_BLYNK_`, and a NodeMCU circuit diagram sits at the root. The repo has no license file and no live demo.

<!-- TODO(somesh): whether you run this at home and what it has caught -->

Which would you rather have: a feed you can check, or an alert that finds you? [See the code on GitHub](https://github.com/SomeshRao007/Home-inviolability.git) or ask Jarvis how it works.
