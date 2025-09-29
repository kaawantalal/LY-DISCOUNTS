#!/usr/bin/env python3
"""
Ultimate launcher for LY Discounts - handles everything automatically
"""

import os
import sys
import subprocess
import time
import json
from pathlib import Path

def print_banner():
    banner = """
╔═══════════════════════════════════════════════════════════════╗
║                                                               ║
║     🛍️  LY DISCOUNTS - LIBYA'S PREMIER DISCOUNT PLATFORM     ║
║                                                               ║
║                    🚀 Local Development Launcher             ║
║                                                               ║
╚═══════════════════════════════════════════════════════════════╝
    """
    print(banner)

def check_and_install_python_deps():
    """Check and install Python dependencies"""
    try:
        import requests
        from rich.console import Console
        print("✅ Python dependencies already installed")
        return True
    except ImportError:
        print("📦 Installing Python dependencies...")
        try:
            subprocess.run([sys.executable, "-m", "pip", "install", "-r", "requirements.txt"], 
                         check=True, capture_output=True)
            print("✅ Python dependencies installed successfully")
            return True
        except Exception as e:
            print(f"❌ Failed to install Python dependencies: {e}")
            return False

def setup_environment():
    """Setup environment file"""
    if not Path('.env').exists():
        if Path('local.env').exists():
            # Copy local.env to .env
            with open('local.env', 'r') as src:
                content = src.read()
            with open('.env', 'w') as dst:
                dst.write(content)
            print("✅ Environment file created from local.env")
        elif Path('env.example').exists():
            # Copy env.example to .env with modifications
            with open('env.example', 'r') as src:
                content = src.read()
            
            # Update with local development values
            content = content.replace(
                'DATABASE_URL="postgresql://postgres:postgres@localhost:5432/ly_discounts"',
                'DATABASE_URL="postgresql://ly:ly@localhost:5432/ly_discounts"'
            )
            content = content.replace(
                'JWT_SECRET="your-super-secret-jwt-key-here-32-chars-min"',
                'JWT_SECRET="ly-discounts-local-dev-secret-key-32-chars-minimum"'
            )
            
            with open('.env', 'w') as dst:
                dst.write(content)
            print("✅ Environment file created from example")
        else:
            print("⚠️  No environment template found, using defaults")
    else:
        print("✅ Environment file already exists")

def main():
    print_banner()
    
    # Step 1: Check Python dependencies
    if not check_and_install_python_deps():
        sys.exit(1)
    
    # Step 2: Setup environment
    setup_environment()
    
    print("\n🚀 Launching LY Discounts Development Environment...\n")
    
    # Step 3: Launch the main orchestrator
    try:
        subprocess.run([sys.executable, "local-deployment-orchestrator.py"])
    except KeyboardInterrupt:
        print("\n\n👋 Thanks for using LY Discounts!")
    except Exception as e:
        print(f"\n❌ Error running orchestrator: {e}")
        sys.exit(1)

if __name__ == "__main__":
    main()
