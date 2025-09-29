#!/usr/bin/env python3
"""
Simple launcher for LY Discounts local development
"""

import subprocess
import sys
import os

def main():
    print("🚀 Starting LY Discounts Local Development Environment")
    print("=" * 60)
    
    # Check if Python dependencies are installed
    try:
        import requests
        from rich.console import Console
    except ImportError:
        print("📦 Installing Python dependencies...")
        subprocess.run([sys.executable, "-m", "pip", "install", "-r", "requirements.txt"], check=True)
        print("✅ Python dependencies installed")
    
    # Copy local environment file if .env doesn't exist
    if not os.path.exists('.env'):
        if os.path.exists('local.env'):
            subprocess.run(['cp', 'local.env', '.env'], shell=True)
            print("✅ Environment file created")
        elif os.path.exists('env.example'):
            subprocess.run(['cp', 'env.example', '.env'], shell=True)
            print("✅ Environment file created from example")
    
    # Start the main orchestrator
    subprocess.run([sys.executable, "local-deployment-orchestrator.py"])

if __name__ == "__main__":
    main()
