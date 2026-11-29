---
title: "Proactive Autoscaling Strategy"
description: "A Transformers Based Model"
image: "/images/cloud system.png"
github: "https://github.com/SomeshRao007/PROACTIVE-AUTOSCALING-FOR-HIGH-WEB-TRAFFIC-ENVIRONMENTS-A-TRANSFORMERS-BASED-APPROACH.git"
order: 9
draft: true
---

Kubernetes can add capacity once a web app's traffic changes. I kept wondering whether it could add capacity before the traffic arrived.

## The problem

Many web applications now run on cloud platforms, and they can comprise hundreds of microservices with intricate interdependencies that need sophisticated orchestration. Kubernetes auto-scaling adapts them to changing client needs, but for high-traffic web environments I wanted scaling that anticipates demand.

## What I built

The key decision was to drive proactive auto-scaling with a transformer-based model, aiming to improve resource utilization efficiency and performance. To test it, I compared the Transformer against ARIMA and Random Forest on a month's worth of NASA server log data. The comparison pointed to a broader lesson: the right model depends on the specific requirements and constraints of each application, so model selection should be tailored, not fixed.

- Transformer models trained in two versions, regular and weekday
- NASA access logs at 1-minute and 5-minute intervals
- Three Jupyter notebooks, one per model
- Kubernetes auto-scaling

## Where it landed

This is a research paper, not a product. Alongside the notebooks, the repository keeps the prediction plots for every model and architecture diagrams of Kubernetes' Horizontal Pod Autoscaler and of the predictive autoscaler, with its prediction module and autoscaler decision step.

<!-- TODO(somesh): where this paper was published or submitted -->

I still wonder how these models would compare on traffic that looks nothing like those logs. [See the code on GitHub](https://github.com/SomeshRao007/PROACTIVE-AUTOSCALING-FOR-HIGH-WEB-TRAFFIC-ENVIRONMENTS-A-TRANSFORMERS-BASED-APPROACH.git) or ask Jarvis how it works.
