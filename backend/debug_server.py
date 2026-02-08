import sys
import os
import logging

# Set up logging
logging.basicConfig(level=logging.DEBUG)
logger = logging.getLogger(__name__)

# Add the current directory to the path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

print("Starting debug server...")
print(f"Current working directory: {os.getcwd()}")
print(f"Python path: {sys.path[:3]}...")  # Show first 3 paths

try:
    from main import app
    print("Successfully imported main app")
    
    import uvicorn
    print("Successfully imported uvicorn")
    
    print("Starting uvicorn server on port 8004...")
    uvicorn.run(app, host="0.0.0.0", port=8004, log_level="debug")
    
except ImportError as e:
    print(f"Import error: {e}")
    import traceback
    traceback.print_exc()
except Exception as e:
    print(f"General error: {e}")
    import traceback
    traceback.print_exc()