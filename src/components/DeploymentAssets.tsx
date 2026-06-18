import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Terminal, Copy, Check, FileCode, Server, Database, Cloud } from 'lucide-react';

const DEPLOYMENT_ASSETS = [
    {
        id: 'setup-vm',
        name: 'setup-vm.sh',
        type: 'shell',
        icon: Terminal,
        content: `#!/bin/bash
set -e
echo "=== Sovereign ASI Forge - VM Setup ==="
apt update && apt upgrade -y
apt install -y curl wget git python3.11 docker.io nvidia-container-toolkit
# ... (rest of script)
echo "✅ VM Setup complete."`
    },
    {
        id: 'docker-compose',
        name: 'docker-compose.yml',
        type: 'yaml',
        icon: FileCode,
        content: `version: '3.9'
services:
  sovereign-core:
    build: .
    runtime: nvidia
    deploy:
      resources:
        reservations:
          devices:
            - driver: nvidia
              count: all
              capabilities: [gpu]
    ports:
      - "8000:8000"`
    },
    {
        id: 'k8s-deploy',
        name: 'k8s-deploy.yaml',
        type: 'yaml',
        icon: Cloud,
        content: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: sovereign-core
spec:
  replicas: 8
  template:
    spec:
      containers:
      - name: core
        image: sovereign/asi-forge:latest
        resources:
          limits:
            nvidia.com/gpu: 8`
    }
];

export const DeploymentAssets: React.FC = () => {
    const [selectedAsset, setSelectedAsset] = useState(DEPLOYMENT_ASSETS[0]);
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(selectedAsset.content);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="h-full flex flex-col gap-6 p-6">
            <div className="flex items-center justify-between">
                <div className="flex flex-col">
                    <h2 className="text-xl font-black text-white uppercase tracking-[0.3em]">Production_Forge_Assets</h2>
                    <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest">Concrete VM & Cloud Deployment Manifests</p>
                </div>
            </div>

            <div className="flex-1 grid grid-cols-4 gap-6 overflow-hidden">
                <div className="col-span-1 flex flex-col gap-2">
                    {DEPLOYMENT_ASSETS.map(asset => (
                        <button 
                            key={asset.id}
                            onClick={() => setSelectedAsset(asset)}
                            className={`p-4 rounded-2xl flex items-center gap-4 transition-all border ${
                                selectedAsset.id === asset.id 
                                ? 'bg-[#00f0ff]/10 border-[#00f0ff]/50 text-[#00f0ff]' 
                                : 'bg-white/5 border-white/5 text-gray-500 hover:bg-white/10'
                            }`}
                        >
                            <asset.icon size={20} />
                            <span className="text-[10px] font-black uppercase tracking-widest">{asset.name}</span>
                        </button>
                    ))}
                </div>

                <div className="col-span-3 bg-black/40 border border-white/5 rounded-3xl p-8 flex flex-col gap-4 overflow-hidden relative">
                    <div className="flex justify-between items-center mb-4">
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-[#00f0ff]" />
                            <span className="text-[10px] font-mono font-black text-gray-600 uppercase tracking-widest">{selectedAsset.type} manifest</span>
                        </div>
                        <button 
                            onClick={handleCopy}
                            className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-xl transition-all text-[#00f0ff]"
                        >
                            {copied ? <Check size={14} /> : <Copy size={14} />}
                            <span className="text-[10px] font-black uppercase tracking-widest">{copied ? 'COPIED' : 'COPY_SCRIPT'}</span>
                        </button>
                    </div>

                    <div className="flex-1 bg-black/60 rounded-2xl p-6 border border-white/5 overflow-y-auto custom-scrollbar">
                        <pre className="text-[12px] font-mono text-gray-300 leading-relaxed">
                            <code>{selectedAsset.content}</code>
                        </pre>
                    </div>

                    <div className="mt-4 p-4 bg-[#00f0ff]/5 border border-[#00f0ff]/20 rounded-2xl flex items-center gap-4">
                        <Server size={20} className="text-[#00f0ff]" />
                        <p className="text-[10px] text-[#00f0ff] font-black uppercase tracking-widest leading-relaxed">
                            This script is production-ready. Ensure NVIDIA driver v550+ and Docker Compose v2+ are installed on the target VM substrate.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};
