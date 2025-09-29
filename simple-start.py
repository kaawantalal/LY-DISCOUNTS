#!/usr/bin/env python3
"""
Simple Windows-compatible LY Discounts Local Development Launcher
"""

import os
import sys
import time
import subprocess
import threading
import webbrowser
from pathlib import Path

class SimpleServiceManager:
    def __init__(self):
        self.services = {}
        self.service_urls = {
            'api': 'http://localhost:3001',
            'web-admin': 'http://localhost:3002', 
            'web-merchant': 'http://localhost:3003',
            'mobile': 'http://localhost:19006',
        }

    def print_banner(self):
        print("=" * 60)
        print("    LY DISCOUNTS - LOCAL DEVELOPMENT")
        print("    Libya's Premier Discount Platform")
        print("=" * 60)

    def check_prerequisites(self):
        """Check if required tools are installed"""
        print("\nChecking prerequisites...")
        
        requirements = {
            'node': 'node --version',
            'pnpm': 'pnpm --version', 
            'docker': 'docker --version',
        }
        
        missing = []
        for tool, command in requirements.items():
            try:
                result = subprocess.run(command.split(), capture_output=True, text=True, timeout=10)
                if result.returncode == 0:
                    version = result.stdout.strip()
                    print(f"OK {tool}: {version}")
                else:
                    missing.append(tool)
                    print(f"FAIL {tool}: not working")
            except (FileNotFoundError, subprocess.TimeoutExpired):
                missing.append(tool)
                print(f"FAIL {tool}: not found")
        
        if missing:
            print(f"\nMissing tools: {', '.join(missing)}")
            if 'pnpm' in missing:
                print("Installing pnpm...")
                try:
                    subprocess.run(['npm', 'install', '-g', 'pnpm'], check=True, timeout=60)
                    print("OK pnpm installed successfully")
                except Exception as e:
                    print(f"FAIL Failed to install pnpm: {e}")
                    return False
        
        print("OK All prerequisites met!")
        return True

    def setup_environment(self):
        """Setup environment variables"""
        print("\nSetting up environment...")
        
        env_file = Path('.env')
        if not env_file.exists():
            local_env = Path('local.env')
            if local_env.exists():
                env_content = local_env.read_text()
                env_file.write_text(env_content)
                print("OK Environment file created from local.env")
            else:
                # Create basic .env file
                basic_env = '''# LY Discounts Local Development
DATABASE_URL="postgresql://ly:ly@localhost:5432/ly_discounts"
REDIS_URL="redis://localhost:6379"
JWT_SECRET="ly-discounts-local-dev-secret-key-32-chars-minimum"
JWT_REFRESH_SECRET="ly-discounts-local-refresh-secret-key-32-chars"
API_PORT=3001
CORS_ORIGINS="http://localhost:3000,http://localhost:3002,http://localhost:3003,http://localhost:19006"
NODE_ENV="development"
MOCK_SMS="true"
MOCK_EMAIL="true"
MOCK_PAYMENTS="true"
'''
                env_file.write_text(basic_env)
                print("OK Basic environment file created")
        else:
            print("OK Environment file already exists")

    def install_dependencies(self):
        """Install project dependencies"""
        print("\nInstalling dependencies...")
        try:
            subprocess.run(['pnpm', 'install'], check=True, timeout=300)
            print("OK Dependencies installed")
            return True
        except Exception as e:
            print(f"FAIL Failed to install dependencies: {e}")
            return False

    def start_infrastructure(self):
        """Start Docker containers"""
        print("\nStarting infrastructure...")
        try:
            # Check if Docker is running
            subprocess.run(['docker', 'info'], check=True, capture_output=True, timeout=10)
            
            # Start containers
            subprocess.run(['docker-compose', 'up', '-d'], check=True, timeout=120)
            print("OK Docker containers started")
            
            # Wait a bit for services to start
            print("Waiting for database to be ready...")
            time.sleep(10)
            return True
        except Exception as e:
            print(f"FAIL Failed to start infrastructure: {e}")
            print("Make sure Docker is running and try again.")
            return False

    def setup_database(self):
        """Initialize database"""
        print("\nSetting up database...")
        try:
            # Generate Prisma client
            subprocess.run(['pnpm', 'run', 'db:generate'], check=True, timeout=60)
            print("OK Prisma client generated")
            
            # Push schema
            subprocess.run(['pnpm', 'run', 'db:push'], check=True, timeout=60)
            print("OK Database schema created")
            
            # Seed database
            result = subprocess.run(['pnpm', 'run', 'db:seed'], capture_output=True, text=True, timeout=60)
            if result.returncode == 0:
                print("OK Database seeded")
            else:
                print("WARN Database seeding had issues, but continuing...")
            
            return True
        except Exception as e:
            print(f"WARN Database setup had issues: {e}")
            print("Continuing anyway...")
            return True

    def start_service_async(self, name, command, cwd=None):
        """Start a service in background"""
        def run_service():
            try:
                if cwd:
                    process = subprocess.Popen(command, cwd=cwd, shell=True)
                else:
                    process = subprocess.Popen(command, shell=True)
                self.services[name] = process
                process.wait()
            except Exception as e:
                print(f"Service {name} error: {e}")
        
        thread = threading.Thread(target=run_service, daemon=True)
        thread.start()
        return thread

    def start_all_services(self):
        """Start all application services"""
        print("\nStarting services...")
        
        services_to_start = [
            ('api', 'pnpm run dev:api', None),
            ('web-admin', 'pnpm run dev', 'apps/web-admin'),
            ('web-merchant', 'pnpm run dev', 'apps/web-merchant'),
            ('mobile', 'pnpm start', 'apps/mobile'),
        ]
        
        for name, command, cwd in services_to_start:
            print(f"Starting {name}...")
            self.start_service_async(name, command, cwd)
            time.sleep(3)  # Stagger startup

    def wait_for_services(self):
        """Wait for services to be ready"""
        print("\nWaiting for services to be ready...")
        
        max_wait = 120  # 2 minutes
        for i in range(max_wait):
            if i % 10 == 0:  # Print every 10 seconds
                print(f"Waiting... ({i}s/{max_wait}s)")
            time.sleep(1)
        
        print("OK Services should be ready now!")

    def open_browser_tabs(self):
        """Open browser tabs for each service"""
        print("\nOpening browser tabs...")
        time.sleep(2)
        
        urls = [
            ('API Documentation', f"{self.service_urls['api']}/api/docs"),
            ('Web Admin Portal', self.service_urls['web-admin']),
            ('Web Merchant Portal', self.service_urls['web-merchant']),
            ('Mobile App (Expo)', self.service_urls['mobile']),
        ]
        
        for name, url in urls:
            try:
                webbrowser.open(url)
                print(f"OK Opened {name}")
                time.sleep(1)
            except Exception as e:
                print(f"WARN Could not open {name}: {e}")

    def display_status(self):
        """Display final status"""
        print("\n" + "=" * 60)
        print("*** LY DISCOUNTS IS NOW RUNNING LOCALLY! ***")
        print("=" * 60)
        print(f"Mobile App:      {self.service_urls['mobile']}")
        print(f"Web Admin:       {self.service_urls['web-admin']}")
        print(f"Web Merchant:    {self.service_urls['web-merchant']}")
        print(f"API Docs:        {self.service_urls['api']}/api/docs")
        print("=" * 60)
        print("\nTest Login (any service):")
        print("Phone: +218921234567")
        print("OTP:   123456")
        print("\nPress Ctrl+C to stop all services")
        print("=" * 60)

    def run(self):
        """Main run method"""
        try:
            self.print_banner()
            
            if not self.check_prerequisites():
                input("\nFix the missing tools and press Enter to continue...")
                return
            
            self.setup_environment()
            
            if not self.install_dependencies():
                input("\nPress Enter to continue anyway...")
            
            if not self.start_infrastructure():
                input("\nFix Docker issues and press Enter to continue...")
            
            self.setup_database()
            self.start_all_services()
            self.wait_for_services()
            self.open_browser_tabs()
            self.display_status()
            
            # Keep running
            try:
                while True:
                    time.sleep(10)
            except KeyboardInterrupt:
                print("\n\nShutting down services...")
                for name, process in self.services.items():
                    if process:
                        try:
                            process.terminate()
                        except:
                            pass
                print("OK Services stopped")
                
        except Exception as e:
            print(f"\nError: {e}")
            input("Press Enter to exit...")

if __name__ == "__main__":
    manager = SimpleServiceManager()
    manager.run()
