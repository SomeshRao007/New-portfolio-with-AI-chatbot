---
title: "SSL Certificate Migration"
description: "SSL Certificates manager Migration within the same server from traefik to Nginx."
image: "/images/ssl migration.png"
github: "https://github.com/SomeshRao007/SSL-Certificates-Migration.git"
order: 8
draft: true
---

Moving a server from Traefik to Nginx sounds like a config change until you ask what happens to the certificates Traefik has been managing for you.

## The problem

Traefik keeps its certificates and ACME account in one `acme.json` file, while Certbot expects its own directory layout under `/etc/letsencrypt`. On the same server, that makes the move a conversion job, not a copy.

## What I built

The key decision was to convert the account and certificates Traefik already holds, because the migration has to keep all the metadata and permissions intact. The Ansible role reads `acme.json`, extracts the account key and certificates, converts the key to JWK with Python, and writes everything into Certbot's `live` and `archive` layout. It then sets permissions, writes a renewal configuration for each domain, and downloads the Let's Encrypt R3 intermediate when a chain file is empty.

- Ansible role, written in Shell and Jinja
- Python 3 with cryptography and pyOpenSSL
- openssl and curl

## Where it landed

It ships as a standalone Ansible role, with no dependencies on other roles, for Ansible 2.1 or higher. You run it against a host with `include_role`, then verify with `certbot certificates` and `certbot show_account`. The ACME file, Certbot directory and temp directory paths are variables in `defaults/main.yml`.

<!-- TODO(somesh): which server you migrated and whether Certbot renewals worked afterwards -->

How does a Traefik account key become a Certbot account?

[See the code on GitHub](https://github.com/SomeshRao007/SSL-Certificates-Migration.git) or ask Jarvis how it works.
