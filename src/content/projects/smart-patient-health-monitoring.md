---
title: "Smart Patient Health Monitoring System"
description: "A Smart Jacket"
image: "/images/Picture1.png"
github: "https://github.com/SomeshRao007/SMART-PATIENT-HEALTH-MONITORING-SYSTEM.git"
order: 14
draft: true
---

What if a jacket could carry the sensors that track your heartbeat, temperature and blood oxygen?

## The problem

Sensors worn on the body can monitor a patient's health continuously, but the readings need to reach the patient anywhere, at any time, and reach a doctor or a loved one in an emergency. The monitor also had to be economical, with simple electronics, low power use and a patient-facing interface.

## What I built

The main decision was the microcontroller. I chose the ESP32 WROOM-32, an updated version of the ESP8266, because it draws little power, keeps the circuit simple and has more than enough flash memory for the planned sensors. Then I picked sensors the ESP32 supports that fit the project's needs.

- DS18B20 digital thermometer: 9- to 12-bit Celsius readings, with an alarm on programmable upper and lower limits
- AD8232 ECG sensor, built to pull small biopotential signals out of noise such as motion
- MAX30100 pulse oximeter and heart-rate sensor, with IR and red LEDs
- C++

## Where it landed

The repo holds Arduino sketches, a circuit diagram and wiring images for the sensors. The plan runs in stages: test each sensor alone with the ESP32, then integrate all three; read the output in the serial monitor, then move it to an IoT dashboard; once everything works, design the PCB in Proteus 8 and have it fabricated.

<!-- TODO(somesh): how far the build got, such as whether the three sensors run together and the dashboard works -->

The open question is how a noisy reading from a worn sensor becomes something a patient can understand. [See the code on GitHub](https://github.com/SomeshRao007/SMART-PATIENT-HEALTH-MONITORING-SYSTEM.git) or ask Jarvis how it works.
