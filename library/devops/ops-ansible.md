---
id: ops-ansible
title: Server setup with Ansible
category: devops
tags: [ansible, configuration-management, playbooks, ssh, idempotent, servers]
summary: Configure one or many Linux servers repeatably with Ansible inventories, idempotent playbooks, roles and vault secrets.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Server setup with Ansible

**Use when:** the same server setup (users, packages, firewall, app service) is repeated by hand, or more than one server must stay identical.

## Quick start
```ini
# inventory.ini
[web]
web1 ansible_host=203.0.113.10
web2 ansible_host=203.0.113.11

[web:vars]
ansible_user=deploy
```
```yaml
# site.yml
- hosts: web
  become: true
  tasks:
    - name: Install packages
      ansible.builtin.apt:
        name: [nginx, ufw, fail2ban]
        state: present
        update_cache: true
    - name: Allow SSH and HTTP(S)
      community.general.ufw: { rule: allow, name: "{{ item }}" }
      loop: [OpenSSH, "Nginx Full"]
    - name: Deploy nginx site
      ansible.builtin.template:
        src: templates/app.conf.j2
        dest: /etc/nginx/sites-available/app
      notify: reload nginx
  handlers:
    - name: reload nginx
      ansible.builtin.service: { name: nginx, state: reloaded }
```
```bash
ansible all -i inventory.ini -m ping
ansible-playbook -i inventory.ini site.yml --check --diff     # dry run
ansible-playbook -i inventory.ini site.yml                    # (ask first)
```

## Core moves
- Use modules (`apt`, `template`, `service`, `user`) instead of `shell`; modules are idempotent.
- Run twice: the second run should report `changed=0`. That proves idempotence.
- `--check --diff` before every real run on production.
- Group tasks into roles: `ansible-galaxy init roles/nginx`.
- Secrets: `ansible-vault encrypt group_vars/web/vault.yml` and run with `--ask-vault-pass`.
- Limit blast radius: `--limit web1` to test on one host first.
- Use fully qualified names (`ansible.builtin.copy`) to avoid collisions.

## Pitfalls
- `shell: apt install ...` always reports changed and hides failures; use the module.
- Handlers only run at the end of the play; use `meta: flush_handlers` when a later task needs the reload.
- Host key prompts hang CI; pre-populate `known_hosts` instead of disabling checking.
- Vault password in the repo defeats the vault.

## Done when
- [ ] Inventory and playbooks are in git.
- [ ] A second run reports zero changes.
- [ ] Secrets are vault-encrypted.
- [ ] A new server reaches the target state with one command.
