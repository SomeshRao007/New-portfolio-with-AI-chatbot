---
title: "Queue Driven Autoscaling"
description: "KEDA event-driven autoscaling on AWS EKS, dispatching queued jobs with Symfony."
image: "/images/queue-autoscaling.png"
github: "https://github.com/SomeshRao007/Queue-Driven-Autoscaling.git"
order: 4
draft: false
---

When a queue fills up, what should add workers, and what must stop them from being killed mid-job?

## The problem

A web dashboard dispatches 1–100 jobs at a time across four workload types: CPU stress, S3 backup, remote SSH command and idle wait. KEDA (Kubernetes Event-Driven Autoscaling) scales worker pods on AWS EKS from queue depth, as either a ScaledObject or a ScaledJob. The scaling query has to avoid two failures: killing workers mid-task and spawning duplicate work.

## What I built

The key decision is where the queue lives. Symfony Messenger uses the Doctrine transport, so messages sit in a PostgreSQL table, `messenger_messages`, that KEDA can query directly. The ScaledObject counts every message, including ones in progress, because a worker sets `delivered_at` as soon as it claims a message, and filtering on it would scale workers down mid-job. The ScaledJob counts only unclaimed messages, because it creates one Kubernetes Job per message, and counting claimed ones would start duplicate work.

- PHP 8.4 and Symfony 8.0 with Symfony Messenger
- PostgreSQL 16 for job records and the queue
- KEDA on AWS EKS, with Prometheus and Grafana
- OpenTofu for the VPC, EKS cluster and monitoring stack

## Where it landed

Locally, `compose.yaml` starts the web app, a worker and PostgreSQL. On EKS, the manifests in `EKS/` are applied in numbered order, and the OpenTofu code in `EKS/Terraform/` provisions the cluster. The scaling page charts queue depth against active pods, with data recorded by a Kubernetes CronJob every minute. Baseline AWS cost is estimated at about $265 per month. My test runs showed that the right scaling type depends on the job: the ScaledObject and the ScaledJob each worked well for the jobs they are meant for.

Is a queue better served by long-lived workers or one Job per message? [See the code on GitHub](https://github.com/SomeshRao007/Queue-Driven-Autoscaling.git) or ask Jarvis how it works.
