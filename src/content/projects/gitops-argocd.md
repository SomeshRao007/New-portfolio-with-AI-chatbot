---
title: "GitOps Pipeline with Argo CD in Kubernetes"
description: "A complete CI/CD pipelines for automated deployments in K8s"
image: "/images/argo.png"
github: "https://github.com/SomeshRao007/GitOps-Pipeline-with-Argo-CD-in-Kubernetes.git"
order: 10
draft: false
---

What if a release were just a commit, and the cluster followed the repository on its own?

## The problem

The task was to dockerize a simple web application, deploy it to a Kubernetes cluster, and manage how its new versions are released. With manual sync, every change to the code needs human intervention to accept it before it reaches the cluster.

## What I built

The key decision was to let Argo CD monitor the Git repository and deploy changes to the cluster automatically, so a change no longer waits for someone to accept it. Releases go through Argo Rollouts using a canary strategy: 20% of traffic goes to the new version first, then 40%, 60% and 80%, with a pause at each step to allow monitoring and a rollback if issues show up.

- Docker, with `httpd:2.4` as the base image
- Kubernetes, run locally on minikube
- Argo CD, for GitOps sync
- Argo Rollouts, for canary releases
- Amazon ECR Public, for container images

## Where it landed

The repo is a four-part walkthrough: setup, the GitOps pipeline, the canary release, and cleanup. It keeps separate manifest folders for Argo CD and Rollouts, and a section on the problems I ran into, including a Rollouts CRD install step I overlooked at first. It ends with the pipeline working: a second image, tagged `new` in ECR, rolled out as Revision 2 through the canary steps.

Want to see how a canary is watched in practice? [See the code on GitHub](https://github.com/SomeshRao007/GitOps-Pipeline-with-Argo-CD-in-Kubernetes.git) or ask Jarvis how it works.
