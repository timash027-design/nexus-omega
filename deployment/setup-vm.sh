# Sovereign ASI Forge - VM Setup
# Run as root

apt update && apt upgrade -y
apt install -y curl wget git python3.11 python3.11-venv python3-pip docker.io docker-compose-plugin nvidia-driver-550 nvidia-container-toolkit

# Setup NVIDIA Container Toolkit
distribution=$(. /etc/os-release;echo $ID$VERSION_ID)
curl -s -L https://nvidia.github.io/nvidia-docker/gpgkey | apt-key add -
curl -s -L https://nvidia.github.io/nvidia-docker/$distribution/nvidia-docker.list | tee /etc/apt/sources.list.d/nvidia-docker.list

apt update
apt install -y nvidia-container-toolkit
nvidia-ctk runtime configure --runtime=docker
systemctl restart docker

# Add user
useradd -m -s /bin/bash sovereign || true
usermod -aG docker sovereign

echo "✅ VM Setup complete."
nvidia-smi
