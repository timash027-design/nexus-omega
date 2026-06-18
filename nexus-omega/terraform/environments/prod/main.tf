module "network" {
  source = "../../modules/network"
  cidr   = "10.0.0.0/16"
  region = "ca-central-1"
}

module "eks" {
  source       = "../../modules/eks"
  cluster_name = "nexus-omega"
  region       = "ca-central-1"
  node_groups = {
    ledger = {
      instance = "c7i.4xlarge"
      count    = 5
    }
    stream = {
      instance = "r7i.2xlarge"
      count    = 3
    }
  }
}
