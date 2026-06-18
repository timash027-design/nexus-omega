# Protected B Deployment Manifest for Canadian Government

This directory contains the Terraform configurations required to deploy the Nexus Omega platform into a highly secure, data-resident environment tailored for the Government of Canada.

## Features
- **Region Locking**: Strictly deployed to `northamerica-northeast1` (Montreal) and `northamerica-northeast2` (Toronto).
- **Network Architecture**: Fully private GKE clusters, private Google Access, and Cloud NAT for egress. No public ingress vectors.
- **Hardware Security**: CMEK keys backed by FIPS 140-2 Level 3 HSMs.
- **Data Governance**: Immutable audit logs and encrypted databases.

## Prerequisites
1. Dedicated GCP Project inside a Government of Canada Folder.
2. Interconnect or IPsec VPN configured for the SCED boundary.
3. Pre-existing Google Cloud Storage bucket for Terraform State (Data residency verified).

## Usage
```bash
terraform init
terraform plan -var-file="terraform.tfvars"
terraform apply -var-file="terraform.tfvars"
```
