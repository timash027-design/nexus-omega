# Sovereign Deployments - Canadian Government (Protected B)

## Overview
Nexus Omega provides sovereign, air-gapped, and region-locked deployments for government entities requiring strict data residency and compliance. For the Government of Canada, the infrastructure is designed to meet **Protected B, Medium Integrity, Medium Availability (PBMM)** requirements.

## Architecture

1. **Data Residency**: All data at rest and in transit remains within Canadian borders.
   - Primary Region: `northamerica-northeast1` (Montréal)
   - Disaster Recovery Region: `northamerica-northeast2` (Toronto)

2. **Network Isolation**:
   - Deployed within a dedicated Virtual Private Cloud (VPC).
   - No public ingress is allowed by default; all access is routed through secure Government of Canada network gateways (SCED - Secure Cloud Enablement and Defence).
   - Egress traffic is strictly controlled through Cloud NAT and egress firewalls.

3. **Encryption**:
   - Customer-Managed Encryption Keys (CMEK) via Cloud KMS.
   - Keys are managed and rotated according to CSE (Communications Security Establishment) guidelines.
   - FIPS 140-2 Level 3 validated Hardware Security Modules (HSM) for key generation.

4. **Identity & Access Management (IAM)**:
   - Federated with Government of Canada identity providers (e.g., via SAML/OIDC).
   - Strict Role-Based Access Control (RBAC) and least privilege principles.
   - Audit logging enabled for all data access and administrative actions.

5. **Infrastructure as Code (IaC)**:
   - Fully automated provisioning using Terraform.
   - Environments: `canada-gov-dev`, `canada-gov-staging`, `canada-gov-prod`.

## Deployment Components
- **API Gateway**: Private endpoint accessible only via verified VPN/ExpressRoute/Interconnect.
- **Control Plane**: Manages agent orchestration and runs within a dedicated secure subnet.
- **Cognitive Graph / Vector Memory**: Databases deployed with strict CMEK and local SSD encryption.
- **Ledger/Audit**: Immutable audit logs sent to a centralized, WORM-compliant storage bucket.

## Compliance Checklist
- [x] Data remains in Canada
- [x] PBMM Security Controls mapped
- [x] CMEK utilized for all storage (GCS, Cloud SQL, Bigtable)
- [x] SCED network patterns implemented
