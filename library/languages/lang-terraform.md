---
id: lang-terraform
title: Terraform HCL
category: languages
tags: [terraform, opentofu, hcl, iac, cloud, modules]
summary: Write Terraform and OpenTofu HCL with remote locked state, typed variables, for_each modules, plan review and security scans.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Terraform HCL

**Use when:** provisioning cloud infrastructure (AWS, Azure, GCP, Cloudflare, Hostinger VPS DNS) as code with Terraform or OpenTofu, or fixing an existing configuration.

## Quick start
```bash
terraform init                    # downloads providers, configures backend
terraform fmt -recursive && terraform validate
terraform plan -out tfplan        # read-only preview
terraform apply tfplan            # (ask first) changes real infrastructure
tflint --recursive && trivy config .   # lint + scan; OpenTofu: same commands with tofu
```

## Snippet
```hcl
terraform {
  required_version = ">= 1.10"
  required_providers {
    aws = { source = "hashicorp/aws", version = "~> 6.0" }
  }
  backend "s3" {
    bucket       = "riyadh-tf-state"
    key          = "shop/prod.tfstate"
    region       = "me-central-1"
    use_lockfile = true           # S3 native locking (Terraform 1.10+)
    encrypt      = true
  }
}

variable "env" {
  type = string
  validation {
    condition     = contains(["dev", "prod"], var.env)
    error_message = "env must be dev or prod."
  }
}

locals {
  buckets = toset(["assets", "backups"])
  tags    = { project = "shop", env = var.env, managed_by = "terraform" }
}

resource "aws_s3_bucket" "this" {
  for_each = local.buckets
  bucket   = "shop-${var.env}-${each.key}"
  tags     = local.tags
  lifecycle { prevent_destroy = true }
}

resource "aws_s3_bucket_public_access_block" "this" {
  for_each                = aws_s3_bucket.this
  bucket                  = each.value.id
  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}
output "bucket_names" { value = [for b in aws_s3_bucket.this : b.bucket] }
```

## Core moves
- Remote state with locking and encryption; never commit `terraform.tfstate`.
- Pin `required_version` and provider versions with `~>`; commit `.terraform.lock.hcl`.
- `for_each` over maps or sets for stable addresses; `count` only for on/off toggles.
- Typed variables with `validation` blocks; secrets via environment (`TF_VAR_x`) or a secret manager, marked `sensitive = true`.
- Small reusable modules with clear inputs and outputs; call them with a pinned `source` and `version`.
- Always `plan -out` then apply that exact plan; read every `destroy` and `replace` line.
- Rename resources with `moved {}` blocks and adopt existing ones with `import {}` blocks.

## Pitfalls
- Switching `count` to `for_each` or reordering a `count` list destroys and recreates resources.
- Secrets end up in state in plain text; restrict access to the state bucket.
- Manual console changes cause drift; detect with `terraform plan -refresh-only`.
- `terraform destroy` and `-target` in production are dangerous shortcuts (ask first).

## Done when
- [ ] `fmt -check`, `validate`, `tflint` and a security scan pass.
- [ ] Plan reviewed and contains no unexpected destroy or replace.
- [ ] State is remote, locked and encrypted.
- [ ] Lock file committed; provider and module versions pinned.
