variable "project_id" {
  description = "The GCP Project ID dedicated to the Canadian Government deployment."
  type        = string
}

variable "primary_region" {
  description = "The primary Canadian region (e.g., northamerica-northeast1 for Montreal)."
  type        = string
  default     = "northamerica-northeast1"
}

variable "dr_region" {
  description = "The disaster recovery Canadian region (e.g., northamerica-northeast2 for Toronto)."
  type        = string
  default     = "northamerica-northeast2"
}

variable "gov_vpn_cidr" {
  description = "The CIDR block for the Government of Canada secure access network (SCED)."
  type        = string
}
