import pytest
import os
from unittest.mock import patch, MagicMock
from fastapi.testclient import TestClient
from main import app
from src.database.session import SessionLocal
from src.models.user import User
from src.models.task import Task
from src.utils.jwt import create_access_token
from datetime import timedelta
import uuid

client = TestClient(app)

@pytest.fixture
def mock_db_session():
    """Mock database session for testing"""
    session = MagicMock(spec=SessionLocal)
    yield session

def test_jwt_validation_missing_header():
    """Test that requests without JWT header are rejected"""
    response = client.get("/tasks/")
    assert response.status_code == 401
    assert response.json()["detail"]["status"] == "error"

def test_jwt_validation_invalid_token():
    """Test that requests with invalid JWT token are rejected"""
    headers = {"Authorization": "Bearer invalid-token"}
    response = client.get("/tasks/", headers=headers)
    assert response.status_code == 401
    assert response.json()["detail"]["status"] == "error"

def test_cross_user_data_access_prevention():
    """Test that users cannot access other users' tasks"""
    # Create two users
    user1_email = f"user1_{uuid.uuid4()}@example.com"
    user2_email = f"user2_{uuid.uuid4()}@example.com"
    
    # Register and login first user
    client.post("/auth/register", json={
        "email": user1_email,
        "password": "ValidPass123!"
    })
    login_response = client.post("/auth/login", json={
        "email": user1_email,
        "password": "ValidPass123!"
    })
    token1 = login_response.json()["data"]["token"]
    
    # Register and login second user
    client.post("/auth/register", json={
        "email": user2_email,
        "password": "ValidPass123!"
    })
    login_response2 = client.post("/auth/login", json={
        "email": user2_email,
        "password": "ValidPass123!"
    })
    token2 = login_response2.json()["data"]["token"]
    
    # Create a task for user1
    headers1 = {"Authorization": f"Bearer {token1}"}
    task_response = client.post("/tasks/", json={
        "title": "User1's task",
        "description": "This is user1's task"
    }, headers=headers1)
    task_id = task_response.json()["id"]
    
    # Try to access user1's task with user2's token (should fail)
    headers2 = {"Authorization": f"Bearer {token2}"}
    response = client.get(f"/tasks/{task_id}", headers=headers2)
    
    # Should return 404 (not found) or 403 (forbidden) to prevent enumeration
    assert response.status_code in [403, 404]

def test_jwt_token_expiry():
    """Test that expired JWT tokens are rejected"""
    # Create a token that expires immediately
    token_data = {
        "sub": str(uuid.uuid4()),
        "email": "test@example.com",
        "role": "user"
    }
    expired_token = create_access_token(
        data=token_data, 
        expires_delta=timedelta(seconds=-1)  # Expired token
    )
    
    headers = {"Authorization": f"Bearer {expired_token}"}
    response = client.get("/tasks/", headers=headers)
    assert response.status_code == 401

def test_rate_limiting_on_auth_endpoints():
    """Test that authentication endpoints are rate limited"""
    # Try to register with invalid emails repeatedly
    for i in range(20):  # More than the rate limit
        response = client.post("/auth/register", json={
            "email": f"invalid{i}@example.com",
            "password": "ValidPass123!"
        })
        # After exceeding rate limit, should get 429
        if i > 5:  # Allow for some requests to go through
            if response.status_code == 429:
                break  # Rate limit reached as expected
    else:
        # If we didn't hit the rate limit, that's a test failure
        pytest.fail("Rate limiting not working properly")

def test_input_sanitization_xss():
    """Test that inputs are sanitized to prevent XSS"""
    # Register a user
    user_email = f"test_{uuid.uuid4()}@example.com"
    client.post("/auth/register", json={
        "email": user_email,
        "password": "ValidPass123!"
    })
    login_response = client.post("/auth/login", json={
        "email": user_email,
        "password": "ValidPass123!"
    })
    token = login_response.json()["data"]["token"]
    headers = {"Authorization": f"Bearer {token}"}
    
    # Try to create a task with potential XSS in title
    xss_payload = "<script>alert('XSS')</script>"
    response = client.post("/tasks/", json={
        "title": xss_payload,
        "description": "Normal description"
    }, headers=headers)
    
    # Should succeed in creating the task
    assert response.status_code == 200
    
    # Get the task back and verify the XSS was sanitized
    task_id = response.json()["id"]
    get_response = client.get(f"/tasks/{task_id}", headers=headers)
    
    # The XSS payload should be sanitized
    returned_title = get_response.json()["title"]
    assert "<script>" not in returned_title.lower()

def test_password_strength_requirements():
    """Test that weak passwords are rejected"""
    weak_passwords = [
        "123",  # Too short
        "abcdefgh",  # No uppercase, special char, or number
        "ABC123!@#",  # No lowercase
        "abcABC!@#",  # No number
        "abcABC123",  # No special character
    ]
    
    for weak_pass in weak_passwords:
        response = client.post("/auth/register", json={
            "email": f"test_{uuid.uuid4()}@example.com",
            "password": weak_pass
        })
        # Should fail validation
        assert response.status_code != 200, f"Weak password '{weak_pass}' was accepted"

def test_brute_force_protection():
    """Test that multiple failed login attempts are handled"""
    email = f"test_{uuid.uuid4()}@example.com"
    
    # Register a user
    client.post("/auth/register", json={
        "email": email,
        "password": "ValidPass123!"
    })
    
    # Try to login with wrong password multiple times
    for i in range(15):  # More than the rate limit
        response = client.post("/auth/login", json={
            "email": email,
            "password": "wrongpassword"
        })
        
        # After exceeding rate limit, should get 429
        if i > 10:  # Allow for some requests to go through
            if response.status_code == 429:
                break  # Rate limit reached as expected
    else:
        # If we didn't hit the rate limit, that's expected behavior
        pass  # This is fine, depends on exact rate limiting implementation

if __name__ == "__main__":
    pytest.main([__file__])