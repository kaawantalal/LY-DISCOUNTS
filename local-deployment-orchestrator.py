#!/usr/bin/env python3
"""
LY Discounts - Local Development Orchestrator
Manages all services, databases, and web applications locally
"""

import os
import sys
import time
import json
import signal
import subprocess
import threading
import webbrowser
from pathlib import Path
from typing import Dict, List, Optional
import requests
from rich.console import Console
from rich.panel import Panel
from rich.table import Table
from rich.progress import Progress, SpinnerColumn, TextColumn
from rich.live import Live
from rich.layout import Layout
from rich.text import Text

console = Console()

class ServiceManager:
    def __init__(self):
        self.services: Dict[str, subprocess.Popen] = {}
        self.service_urls = {
            'api': 'http://localhost:3001',
            'web-admin': 'http://localhost:3002', 
            'web-merchant': 'http://localhost:3003',
            'mobile': 'http://localhost:19006',  # Expo dev server
            'database': 'postgresql://ly:ly@localhost:5432/ly_discounts',
            'redis': 'redis://localhost:6379'
        }
        self.service_status = {}
        self.setup_signal_handlers()

    def setup_signal_handlers(self):
        signal.signal(signal.SIGINT, self.cleanup)
        signal.signal(signal.SIGTERM, self.cleanup)

    def cleanup(self, signum=None, frame=None):
        console.print("\n[yellow]Shutting down all services...[/yellow]")
        for name, process in self.services.items():
            if process and process.poll() is None:
                console.print(f"[red]Stopping {name}...[/red]")
                process.terminate()
                try:
                    process.wait(timeout=10)
                except subprocess.TimeoutExpired:
                    process.kill()
        sys.exit(0)

    def check_prerequisites(self):
        """Check if all required tools are installed"""
        console.print("[blue]Checking prerequisites...[/blue]")
        
        requirements = {
            'node': 'node --version',
            'pnpm': 'pnpm --version', 
            'docker': 'docker --version',
            'docker-compose': 'docker-compose --version'
        }
        
        missing = []
        for tool, command in requirements.items():
            try:
                result = subprocess.run(command.split(), capture_output=True, text=True)
                if result.returncode == 0:
                    console.print(f"[green]✓[/green] {tool}: {result.stdout.strip()}")
                else:
                    missing.append(tool)
            except FileNotFoundError:
                missing.append(tool)
        
        if missing:
            console.print(f"[red]❌ Missing tools: {', '.join(missing)}[/red]")
            console.print("[yellow]Please install the missing tools and try again.[/yellow]")
            sys.exit(1)
        
        console.print("[green]✅ All prerequisites met![/green]")

    def setup_environment(self):
        """Setup environment variables and configuration"""
        console.print("[blue]Setting up environment...[/blue]")
        
        # Copy env.example to .env if it doesn't exist
        env_file = Path('.env')
        if not env_file.exists():
            example_env = Path('env.example')
            if example_env.exists():
                env_content = example_env.read_text()
                
                # Update with local development values
                env_content = env_content.replace(
                    'DATABASE_URL="postgresql://postgres:postgres@localhost:5432/ly_discounts"',
                    'DATABASE_URL="postgresql://ly:ly@localhost:5432/ly_discounts"'
                )
                env_content = env_content.replace(
                    'JWT_SECRET="your-super-secret-jwt-key-here-32-chars-min"',
                    'JWT_SECRET="ly-discounts-local-dev-secret-key-32-chars-minimum"'
                )
                env_content = env_content.replace(
                    'JWT_REFRESH_SECRET="your-super-secret-refresh-key-here-32-chars-min"',
                    'JWT_REFRESH_SECRET="ly-discounts-local-refresh-secret-key-32-chars"'
                )
                
                env_file.write_text(env_content)
                console.print("[green]✅ Environment file created[/green]")
            else:
                console.print("[red]❌ env.example not found[/red]")
                sys.exit(1)

    def start_infrastructure(self):
        """Start Docker containers for database and Redis"""
        console.print("[blue]Starting infrastructure (Docker containers)...[/blue]")
        
        try:
            # Start Docker containers
            subprocess.run(['docker-compose', 'up', '-d'], check=True)
            console.print("[green]✅ Docker containers started[/green]")
            
            # Wait for services to be ready
            self.wait_for_service('PostgreSQL', 'localhost', 5432, timeout=60)
            self.wait_for_service('Redis', 'localhost', 6379, timeout=30)
            
        except subprocess.CalledProcessError as e:
            console.print(f"[red]❌ Failed to start Docker containers: {e}[/red]")
            sys.exit(1)

    def wait_for_service(self, name: str, host: str, port: int, timeout: int = 30):
        """Wait for a service to become available"""
        import socket
        
        console.print(f"[yellow]Waiting for {name} to be ready...[/yellow]")
        start_time = time.time()
        
        while time.time() - start_time < timeout:
            try:
                sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
                sock.settimeout(1)
                result = sock.connect_ex((host, port))
                sock.close()
                
                if result == 0:
                    console.print(f"[green]✅ {name} is ready[/green]")
                    return True
            except Exception:
                pass
            
            time.sleep(2)
        
        console.print(f"[red]❌ {name} failed to start within {timeout} seconds[/red]")
        return False

    def setup_database(self):
        """Initialize database schema and seed data"""
        console.print("[blue]Setting up database...[/blue]")
        
        try:
            # Generate Prisma client
            subprocess.run(['pnpm', 'run', 'db:generate'], check=True)
            console.print("[green]✅ Prisma client generated[/green]")
            
            # Push database schema
            subprocess.run(['pnpm', 'run', 'db:push'], check=True)
            console.print("[green]✅ Database schema created[/green]")
            
            # Seed database
            subprocess.run(['pnpm', 'run', 'db:seed'], check=True)
            console.print("[green]✅ Database seeded[/green]")
            
        except subprocess.CalledProcessError as e:
            console.print(f"[red]❌ Database setup failed: {e}[/red]")
            sys.exit(1)

    def install_dependencies(self):
        """Install all project dependencies"""
        console.print("[blue]Installing dependencies...[/blue]")
        
        try:
            subprocess.run(['pnpm', 'install'], check=True)
            console.print("[green]✅ Dependencies installed[/green]")
        except subprocess.CalledProcessError as e:
            console.print(f"[red]❌ Failed to install dependencies: {e}[/red]")
            sys.exit(1)

    def start_service(self, name: str, command: List[str], cwd: Optional[str] = None):
        """Start a service in a separate process"""
        try:
            process = subprocess.Popen(
                command,
                cwd=cwd,
                stdout=subprocess.PIPE,
                stderr=subprocess.STDOUT,
                universal_newlines=True,
                bufsize=1
            )
            self.services[name] = process
            self.service_status[name] = 'starting'
            
            # Start log monitoring thread
            threading.Thread(
                target=self._monitor_service,
                args=(name, process),
                daemon=True
            ).start()
            
            console.print(f"[green]✅ Started {name}[/green]")
            return True
            
        except Exception as e:
            console.print(f"[red]❌ Failed to start {name}: {e}[/red]")
            return False

    def _monitor_service(self, name: str, process: subprocess.Popen):
        """Monitor service output and update status"""
        ready_indicators = {
            'api': ['Nest application successfully started', 'API server running'],
            'web-admin': ['Ready in', 'ready - started server'],
            'web-merchant': ['Ready in', 'ready - started server'],
            'mobile': ['Expo DevTools is running', 'Metro waiting']
        }
        
        while process.poll() is None:
            try:
                line = process.stdout.readline()
                if line:
                    # Check if service is ready
                    if name in ready_indicators:
                        for indicator in ready_indicators[name]:
                            if indicator in line:
                                self.service_status[name] = 'ready'
                                break
                    
                    # Log important messages
                    if any(keyword in line.lower() for keyword in ['error', 'failed', 'exception']):
                        console.print(f"[red]{name}:[/red] {line.strip()}")
                    elif any(keyword in line.lower() for keyword in ['ready', 'started', 'listening']):
                        console.print(f"[green]{name}:[/green] {line.strip()}")
            except:
                break
        
        self.service_status[name] = 'stopped'

    def start_all_services(self):
        """Start all application services"""
        console.print("[blue]Starting all services...[/blue]")
        
        services_to_start = [
            ('api', ['pnpm', 'run', 'dev:api'], None),
            ('web-admin', ['pnpm', 'run', 'dev'], 'apps/web-admin'),
            ('web-merchant', ['pnpm', 'run', 'dev'], 'apps/web-merchant'),
            ('mobile', ['pnpm', 'start'], 'apps/mobile'),
        ]
        
        for name, command, cwd in services_to_start:
            self.start_service(name, command, cwd)
            time.sleep(2)  # Stagger service startup

    def wait_for_all_services(self):
        """Wait for all services to be ready"""
        console.print("[blue]Waiting for all services to be ready...[/blue]")
        
        max_wait = 120  # 2 minutes
        start_time = time.time()
        
        while time.time() - start_time < max_wait:
            ready_count = sum(1 for status in self.service_status.values() if status == 'ready')
            total_services = len(self.service_status)
            
            if ready_count == total_services:
                console.print("[green]✅ All services are ready![/green]")
                return True
            
            console.print(f"[yellow]Services ready: {ready_count}/{total_services}[/yellow]")
            time.sleep(3)
        
        console.print("[red]❌ Some services failed to start within timeout[/red]")
        return False

    def check_service_health(self, name: str, url: str) -> bool:
        """Check if a service is healthy"""
        try:
            response = requests.get(f"{url}/health", timeout=5)
            return response.status_code == 200
        except:
            try:
                response = requests.get(url, timeout=5)
                return response.status_code < 400
            except:
                return False

    def display_status_dashboard(self):
        """Display a real-time status dashboard"""
        def create_dashboard():
            layout = Layout()
            
            # Services table
            table = Table(title="LY Discounts - Local Development Status")
            table.add_column("Service", style="cyan")
            table.add_column("Status", style="green")
            table.add_column("URL", style="blue")
            table.add_column("Health", style="yellow")
            
            for name, url in self.service_urls.items():
                if name in ['database', 'redis']:
                    continue
                    
                status = self.service_status.get(name, 'stopped')
                status_color = {
                    'ready': '[green]Ready[/green]',
                    'starting': '[yellow]Starting[/yellow]', 
                    'stopped': '[red]Stopped[/red]'
                }.get(status, '[red]Unknown[/red]')
                
                health = '🟢' if self.check_service_health(name, url) else '🔴'
                
                table.add_row(name.title(), status_color, url, health)
            
            return Panel(table, title="Service Status", border_style="bright_blue")
        
        with Live(create_dashboard(), refresh_per_second=1) as live:
            try:
                while True:
                    live.update(create_dashboard())
                    time.sleep(2)
            except KeyboardInterrupt:
                pass

    def open_browser_tabs(self):
        """Open all services in browser tabs"""
        console.print("[blue]Opening browser tabs...[/blue]")
        
        urls_to_open = [
            ('API Documentation', f"{self.service_urls['api']}/api/docs"),
            ('Web Admin', self.service_urls['web-admin']),
            ('Web Merchant', self.service_urls['web-merchant']),
            ('Mobile (Expo)', self.service_urls['mobile']),
        ]
        
        time.sleep(3)  # Wait a bit for services to be ready
        
        for name, url in urls_to_open:
            try:
                webbrowser.open(url)
                console.print(f"[green]✅ Opened {name}[/green]")
                time.sleep(1)
            except Exception as e:
                console.print(f"[yellow]⚠️  Could not open {name}: {e}[/yellow]")

    def run(self):
        """Main orchestration method"""
        console.print(Panel.fit(
            "[bold blue]LY Discounts - Local Development Orchestrator[/bold blue]",
            border_style="bright_blue"
        ))
        
        try:
            # Setup phase
            self.check_prerequisites()
            self.setup_environment()
            self.install_dependencies()
            
            # Infrastructure phase
            self.start_infrastructure()
            self.setup_database()
            
            # Application phase
            self.start_all_services()
            
            console.print("[green]🚀 All services started! Waiting for readiness...[/green]")
            
            if self.wait_for_all_services():
                # Success phase
                console.print(Panel.fit(
                    "[bold green]🎉 LY Discounts is now running locally![/bold green]\n\n"
                    f"📱 Mobile App: {self.service_urls['mobile']}\n"
                    f"👨‍💼 Web Admin: {self.service_urls['web-admin']}\n" 
                    f"🏪 Web Merchant: {self.service_urls['web-merchant']}\n"
                    f"🔧 API Docs: {self.service_urls['api']}/api/docs\n\n"
                    "[yellow]Press Ctrl+C to stop all services[/yellow]",
                    border_style="bright_green"
                ))
                
                # Open browser tabs
                self.open_browser_tabs()
                
                # Display real-time dashboard
                self.display_status_dashboard()
            else:
                console.print("[red]❌ Some services failed to start properly[/red]")
                self.cleanup()
                
        except KeyboardInterrupt:
            self.cleanup()
        except Exception as e:
            console.print(f"[red]❌ Orchestration failed: {e}[/red]")
            self.cleanup()

if __name__ == "__main__":
    manager = ServiceManager()
    manager.run()
