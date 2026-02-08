import sys
import os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

try:
    from main import app
    print("[SUCCESS] Successfully imported main app")
    
    import uvicorn
    print("[SUCCESS] Successfully imported uvicorn")
    
    # Check if we can create the database
    from sqlmodel import SQLModel, create_engine
    from src.database.session import DATABASE_URL
    print(f"[INFO] Database URL: {DATABASE_URL}")
    
    # Try to create a simple SQLite database
    if DATABASE_URL.startswith("sqlite:///"):
        sqlite_url = DATABASE_URL
    else:
        sqlite_url = "sqlite:///./todo_backend_test.db"
    print(f"[INFO] SQLite URL: {sqlite_url}")
    engine = create_engine(sqlite_url)
    SQLModel.metadata.create_all(engine)
    print("[SUCCESS] Successfully created database tables")
    
    print("[SUCCESS] Backend setup appears to be working correctly")
    
except Exception as e:
    print(f"[ERROR] Error: {e}")
    import traceback
    traceback.print_exc()