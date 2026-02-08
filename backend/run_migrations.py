#!/usr/bin/env python
"""
Script to initialize the database and run migrations
"""
import subprocess
import sys
import os
from dotenv import load_dotenv

load_dotenv()

def run_migrations():
    """Run alembic migrations to create database tables"""
    try:
        # Check if alembic is installed
        import alembic
    except ImportError:
        print("Installing alembic...")
        subprocess.check_call([sys.executable, "-m", "pip", "install", "alembic"])
    
    # Initialize alembic if not already done
    if not os.path.exists("alembic.ini"):
        print("Initializing alembic...")
        subprocess.check_call(["alembic", "init", "alembic"])
    
    # Run the migration
    print("Running database migrations...")
    result = subprocess.run([
        "alembic", "upgrade", "head"
    ], capture_output=True, text=True)
    
    if result.returncode == 0:
        print("Database migrations completed successfully!")
        print(result.stdout)
    else:
        print("Error running migrations:")
        print(result.stderr)

if __name__ == "__main__":
    run_migrations()