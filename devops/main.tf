terraform {
  required_version = ">= 1.5.0"
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}

provider "aws" {
  region = "us-west-2"
}

# 1. VPC & Multi-AZ Subnets
module "vpc" {
  source  = "terraform-aws-modules/vpc/aws"
  version = "5.0.0"

  name = "aegis-recovery-vpc"
  cidr = "10.0.0.0/16"

  azs             = ["us-west-2a", "us-west-2b", "us-west-2c"]
  private_subnets = ["10.0.1.0/24", "10.0.2.0/24", "10.0.3.0/24"]
  public_subnets  = ["10.0.101.0/24", "10.0.102.0/24", "10.0.103.0/24"]

  enable_nat_gateway = true
  single_nat_gateway = false
}

# 2. AWS EKS Managed Kubernetes Cluster
module "eks" {
  source  = "terraform-aws-modules/eks/aws"
  version = "19.15.0"

  cluster_name    = "aegis-recovery-cluster"
  cluster_version = "1.28"

  vpc_id shadow_nodes = module.vpc.vpc_id
  subnet_ids         = module.vpc.private_subnets

  eks_managed_node_groups = {
    ai_workers = {
      min_size     = 3
      max_size     = 10
      desired_size = 3

      instance_types = ["t3.xlarge"]
    }
  }
}

# 3. AWS RDS PostgreSQL with PostGIS & Encryption
resource "aws_db_instance" "aegis_rds" {
  allocated_storage     = 100
  max_allocated_storage = 500
  engine                = "postgres"
  engine_version        = "15.3"
  instance_class        = "db.r6g.xlarge"
  db_name               = "aegis_recovery"
  username              = "aegis_admin"
  password              = "SecurePass2026!Encrypted"
  storage_encrypted     = true
  multi_az              = true
  skip_final_snapshot   = false
}
