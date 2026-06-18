provider "google" {
  project = var.project_id
  region  = var.primary_region
}

terraform {
  backend "gcs" {
    bucket = "nexus-omega-tf-state-ca-gov"
    prefix = "terraform/state"
  }
}

module "vpc" {
  source  = "terraform-google-modules/network/google"
  version = "~> 6.0"

  project_id   = var.project_id
  network_name = "nexus-omega-ca-gov-vpc"
  routing_mode = "GLOBAL"

  subnets = [
    {
      subnet_name           = "control-plane-subnet"
      subnet_ip             = "10.10.10.0/24"
      subnet_region         = var.primary_region
      subnet_private_access = "true"
    },
    {
      subnet_name           = "data-plane-subnet"
      subnet_ip             = "10.10.20.0/24"
      subnet_region         = var.primary_region
      subnet_private_access = "true"
    }
  ]
}

# Customer Managed Encryption Keys (CMEK) tailored for Protected B
resource "google_kms_key_ring" "nexus_omega_keyring" {
  name     = "nexus-omega-ca-gov-keyring"
  location = var.primary_region
}

resource "google_kms_crypto_key" "nexus_omega_key" {
  name            = "nexus-omega-ca-gov-key"
  key_ring        = google_kms_key_ring.nexus_omega_keyring.id
  rotation_period = "7776000s" # 90 days required by policy

  version_template {
    algorithm        = "GOOGLE_SYMMETRIC_ENCRYPTION"
    protection_level = "HSM" # Hardware Security Module required for government tier
  }
}

# GKE Cluster strictly private
resource "google_container_cluster" "primary" {
  name     = "nexus-omega-gke-ca-gov"
  location = var.primary_region
  
  network    = module.vpc.network_name
  subnetwork = module.vpc.subnets_names[0]

  private_cluster_config {
    enable_private_nodes    = true
    enable_private_endpoint = true
    master_ipv4_cidr_block  = "172.16.0.0/28"
  }

  master_authorized_networks_config {
    cidr_blocks {
      cidr_block   = var.gov_vpn_cidr # Only allow access from Gov VPN
      display_name = "Gov_VPN_Access"
    }
  }

  node_config {
    machine_type = "e2-standard-4"
    disk_type    = "pd-ssd"
    
    # Ensuring nodes are encrypted with CMEK
    boot_disk_kms_key = google_kms_crypto_key.nexus_omega_key.id
    
    shielded_instance_config {
      enable_secure_boot          = true
      enable_integrity_monitoring = true
    }
  }
}
