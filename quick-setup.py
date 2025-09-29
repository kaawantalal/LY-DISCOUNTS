#!/usr/bin/env python3
"""
Quick Setup Script for LY Discounts Local Development
Installs dependencies and prepares the environment
"""

import os
import sys
import subprocess
import platform
from pathlib import Path

def run_command(command, description):
    """Run a command and handle errors"""
    print(f"⏳ {description}...")
    try:
        result = subprocess.run(command, shell=True, check=True, capture_output=True, text=True)
        print(f"✅ {description} completed")
        return True
    except subprocess.CalledProcessError as e:
        print(f"❌ {description} failed: {e.stderr}")
        return False

def main():
    print("🚀 LY Discounts - Quick Setup")
    print("=" * 50)
    
    # Check Python version
    if sys.version_info < (3, 8):
        print("❌ Python 3.8 or higher is required")
        sys.exit(1)
    
    print(f"✅ Python {sys.version_info.major}.{sys.version_info.minor} detected")
    
    # Install Python dependencies
    if not run_command("pip install -r requirements.txt", "Installing Python dependencies"):
        sys.exit(1)
    
    # Check if Node.js is installed
    if not run_command("node --version", "Checking Node.js installation"):
        print("❌ Node.js is not installed. Please install Node.js 18+ and try again.")
        sys.exit(1)
    
    # Check if pnpm is installed
    if not run_command("pnpm --version", "Checking pnpm installation"):
        print("📦 Installing pnpm...")
        if not run_command("npm install -g pnpm", "Installing pnpm"):
            sys.exit(1)
    
    # Check if Docker is installed and running
    if not run_command("docker --version", "Checking Docker installation"):
        print("❌ Docker is not installed. Please install Docker and try again.")
        sys.exit(1)
    
    if not run_command("docker info", "Checking Docker daemon"):
        print("❌ Docker daemon is not running. Please start Docker and try again.")
        sys.exit(1)
    
    print("\n🎉 Setup completed successfully!")
    print("📋 Next steps:")
    print("   1. Run: python local-deployment-orchestrator.py")
    print("   2. Wait for all services to start")
    print("   3. Open the provided URLs in your browser")

if __name__ == "__main__":
    main()
