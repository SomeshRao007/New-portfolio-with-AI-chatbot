---
title: "Odoo Module Automation Pipeline"
description: "Just update your code and with a single git push get your odoo modules within multiple servers updated"
image: "/images/Odoo-Module-Automation.png"
github: "https://github.com/SomeshRao007/Odoo_Module_Automation_Pipeline.git"
order: 6
draft: true
---

What should one git push do to a set of live Odoo servers?

## The problem

Updating a module on an Odoo server means pulling the code, upgrading the module and restarting the service. The goal is one git push that does it across several servers, with each branch mapped to a server group: `main` to `odoo17_production`, `staging` to `odoo16_staging` and `develop` to `odoo16_clients`.

## What I built

The key decision was to run every workflow step inside a custom Alpine image that already carries Ansible, so the GitHub runner needs no Ansible install.

- GitHub Actions workflow, triggered by pushes to `main`, `staging` and `develop`
- Alpine-based Docker image with Ansible, Git, OpenSSH and Bash
- Ansible playbook limited to the branch's server group, upgrading with `--stop-after-init` before a systemd restart
- Three required GitHub secrets: SSH key, Ansible inventory and repo URL

## Where it landed

It ships as a Dockerfile, a deploy workflow, an Ansible playbook and an example inventory. The image can go to Docker Hub or GitHub Container Registry, and the setup guide runs from SSH keys to sudo permissions, with a quick-start checklist and troubleshooting notes. A full deploy takes about 2–3 minutes.

<!-- TODO(somesh): whether it runs on your own Odoo servers today -->

What happens when the upgrade fails on one server in a group? [See the code on GitHub](https://github.com/SomeshRao007/Odoo_Module_Automation_Pipeline.git) or ask Jarvis how it works.
