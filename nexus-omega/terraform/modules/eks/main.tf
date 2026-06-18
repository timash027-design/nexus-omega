resource "aws_eks_cluster" "main" {
  name    = var.cluster_name
  version = "1.31"
  vpc_config {
    endpoint_private_access = true
    endpoint_public_access  = false
    subnet_ids              = var.subnets
  }
}

resource "aws_eks_node_group" "nodes" {
  for_each        = var.node_groups
  cluster_name    = aws_eks_cluster.main.name
  node_role_arn   = aws_iam_role.nodes.arn
  scaling_config {
    desired_size = each.value.count
    max_size     = each.value.count * 2
    min_size     = each.value.count
  }
  instance_types = [each.value.instance]
}
