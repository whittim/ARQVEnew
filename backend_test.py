#!/usr/bin/env python3
"""
ARQVE Backend API Testing Suite
Tests the FastAPI backend endpoints for proper functionality
"""

import requests
import json
import os
import sys
from datetime import datetime

# Get backend URL from frontend .env file
def get_backend_url():
    try:
        with open('/app/frontend/.env', 'r') as f:
            for line in f:
                if line.startswith('EXPO_PUBLIC_BACKEND_URL='):
                    base_url = line.split('=', 1)[1].strip()
                    return f"{base_url}/api"
    except Exception as e:
        print(f"Error reading frontend .env: {e}")
    
    # Fallback to localhost for testing
    return "http://localhost:8001/api"

BASE_URL = get_backend_url()
print(f"Testing backend at: {BASE_URL}")

class ARQVEBackendTester:
    def __init__(self):
        self.base_url = BASE_URL
        self.test_results = []
        self.session = requests.Session()
        self.session.headers.update({
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        })

    def log_test(self, test_name, success, message, response_data=None):
        """Log test results"""
        status = "✅ PASS" if success else "❌ FAIL"
        print(f"{status} {test_name}: {message}")
        
        self.test_results.append({
            'test': test_name,
            'success': success,
            'message': message,
            'response_data': response_data,
            'timestamp': datetime.now().isoformat()
        })

    def test_health_check(self):
        """Test the basic API health check endpoint: GET /api/"""
        try:
            response = self.session.get(f"{self.base_url}/")
            
            if response.status_code == 200:
                data = response.json()
                if isinstance(data, dict) and 'message' in data:
                    self.log_test(
                        "Health Check", 
                        True, 
                        f"Health check successful. Response: {data}",
                        data
                    )
                    return True
                else:
                    self.log_test(
                        "Health Check", 
                        False, 
                        f"Invalid response format: {data}",
                        data
                    )
                    return False
            else:
                self.log_test(
                    "Health Check", 
                    False, 
                    f"HTTP {response.status_code}: {response.text}"
                )
                return False
                
        except requests.exceptions.RequestException as e:
            self.log_test("Health Check", False, f"Connection error: {str(e)}")
            return False
        except json.JSONDecodeError as e:
            self.log_test("Health Check", False, f"JSON decode error: {str(e)}")
            return False

    def test_ai_chat_endpoint(self):
        """Test the AI chat endpoint with sample data"""
        test_payload = {
            "system": "You are ARQVE's AI Stylist. Be concise and stylish.",
            "user": "What should I wear for dinner in Tokyo when it's 20°C?"
        }
        
        try:
            response = self.session.post(
                f"{self.base_url}/ai-chat",
                json=test_payload
            )
            
            if response.status_code == 200:
                data = response.json()
                if isinstance(data, dict) and 'response' in data:
                    ai_response = data['response']
                    if ai_response and len(ai_response.strip()) > 0:
                        self.log_test(
                            "AI Chat Endpoint", 
                            True, 
                            f"AI chat successful. Response length: {len(ai_response)} chars",
                            {"response_preview": ai_response[:100] + "..." if len(ai_response) > 100 else ai_response}
                        )
                        return True
                    else:
                        self.log_test(
                            "AI Chat Endpoint", 
                            False, 
                            "Empty AI response received",
                            data
                        )
                        return False
                else:
                    self.log_test(
                        "AI Chat Endpoint", 
                        False, 
                        f"Invalid response format: {data}",
                        data
                    )
                    return False
            else:
                self.log_test(
                    "AI Chat Endpoint", 
                    False, 
                    f"HTTP {response.status_code}: {response.text}"
                )
                return False
                
        except requests.exceptions.RequestException as e:
            self.log_test("AI Chat Endpoint", False, f"Connection error: {str(e)}")
            return False
        except json.JSONDecodeError as e:
            self.log_test("AI Chat Endpoint", False, f"JSON decode error: {str(e)}")
            return False

    def test_ai_chat_error_handling(self):
        """Test AI chat endpoint error handling with invalid requests"""
        test_cases = [
            {
                "name": "Missing system field",
                "payload": {"user": "Hello"},
                "expected_status": 422
            },
            {
                "name": "Missing user field", 
                "payload": {"system": "You are helpful"},
                "expected_status": 422
            },
            {
                "name": "Empty payload",
                "payload": {},
                "expected_status": 422
            },
            {
                "name": "Invalid JSON structure",
                "payload": {"system": 123, "user": 456},
                "expected_status": 422
            }
        ]
        
        all_passed = True
        
        for test_case in test_cases:
            try:
                response = self.session.post(
                    f"{self.base_url}/ai-chat",
                    json=test_case["payload"]
                )
                
                if response.status_code == test_case["expected_status"]:
                    self.log_test(
                        f"Error Handling - {test_case['name']}", 
                        True, 
                        f"Correctly returned HTTP {response.status_code}"
                    )
                else:
                    self.log_test(
                        f"Error Handling - {test_case['name']}", 
                        False, 
                        f"Expected HTTP {test_case['expected_status']}, got {response.status_code}"
                    )
                    all_passed = False
                    
            except Exception as e:
                self.log_test(
                    f"Error Handling - {test_case['name']}", 
                    False, 
                    f"Exception: {str(e)}"
                )
                all_passed = False
        
        return all_passed

    def test_status_endpoints(self):
        """Test the status check endpoints"""
        # Test GET /api/status
        try:
            response = self.session.get(f"{self.base_url}/status")
            
            if response.status_code == 200:
                data = response.json()
                if isinstance(data, list):
                    self.log_test(
                        "Status GET Endpoint", 
                        True, 
                        f"Status list retrieved successfully. Count: {len(data)}",
                        {"count": len(data)}
                    )
                    status_get_success = True
                else:
                    self.log_test(
                        "Status GET Endpoint", 
                        False, 
                        f"Invalid response format, expected list: {type(data)}",
                        data
                    )
                    status_get_success = False
            else:
                self.log_test(
                    "Status GET Endpoint", 
                    False, 
                    f"HTTP {response.status_code}: {response.text}"
                )
                status_get_success = False
                
        except Exception as e:
            self.log_test("Status GET Endpoint", False, f"Exception: {str(e)}")
            status_get_success = False

        # Test POST /api/status
        test_payload = {
            "client_name": "ARQVE_Test_Client"
        }
        
        try:
            response = self.session.post(
                f"{self.base_url}/status",
                json=test_payload
            )
            
            if response.status_code == 200:
                data = response.json()
                if isinstance(data, dict) and 'id' in data and 'client_name' in data:
                    self.log_test(
                        "Status POST Endpoint", 
                        True, 
                        f"Status created successfully. ID: {data.get('id')}",
                        {"id": data.get('id'), "client_name": data.get('client_name')}
                    )
                    status_post_success = True
                else:
                    self.log_test(
                        "Status POST Endpoint", 
                        False, 
                        f"Invalid response format: {data}",
                        data
                    )
                    status_post_success = False
            else:
                self.log_test(
                    "Status POST Endpoint", 
                    False, 
                    f"HTTP {response.status_code}: {response.text}"
                )
                status_post_success = False
                
        except Exception as e:
            self.log_test("Status POST Endpoint", False, f"Exception: {str(e)}")
            status_post_success = False

        return status_get_success and status_post_success

    def verify_emergent_llm_key(self):
        """Verify that the Emergent LLM Key is configured"""
        try:
            with open('/app/backend/.env', 'r') as f:
                content = f.read()
                if 'EMERGENT_LLM_KEY=' in content:
                    # Extract the key value
                    for line in content.split('\n'):
                        if line.startswith('EMERGENT_LLM_KEY='):
                            key_value = line.split('=', 1)[1].strip()
                            if key_value and len(key_value) > 10:  # Basic validation
                                self.log_test(
                                    "Emergent LLM Key Configuration", 
                                    True, 
                                    f"API key is configured (length: {len(key_value)})"
                                )
                                return True
                            else:
                                self.log_test(
                                    "Emergent LLM Key Configuration", 
                                    False, 
                                    "API key is empty or too short"
                                )
                                return False
                else:
                    self.log_test(
                        "Emergent LLM Key Configuration", 
                        False, 
                        "EMERGENT_LLM_KEY not found in .env file"
                    )
                    return False
        except Exception as e:
            self.log_test(
                "Emergent LLM Key Configuration", 
                False, 
                f"Error reading .env file: {str(e)}"
            )
            return False

    def run_all_tests(self):
        """Run all backend tests"""
        print("=" * 60)
        print("ARQVE Backend API Testing Suite")
        print("=" * 60)
        
        tests = [
            ("Health Check", self.test_health_check),
            ("Emergent LLM Key", self.verify_emergent_llm_key),
            ("AI Chat Endpoint", self.test_ai_chat_endpoint),
            ("Error Handling", self.test_ai_chat_error_handling),
            ("Status Endpoints", self.test_status_endpoints)
        ]
        
        passed = 0
        total = len(tests)
        
        for test_name, test_func in tests:
            print(f"\n--- Running {test_name} ---")
            try:
                if test_func():
                    passed += 1
            except Exception as e:
                print(f"❌ FAIL {test_name}: Unexpected error - {str(e)}")
        
        print("\n" + "=" * 60)
        print(f"TESTING SUMMARY: {passed}/{total} tests passed")
        print("=" * 60)
        
        # Print detailed results
        print("\nDETAILED RESULTS:")
        for result in self.test_results:
            status = "✅" if result['success'] else "❌"
            print(f"{status} {result['test']}: {result['message']}")
        
        return passed == total

if __name__ == "__main__":
    tester = ARQVEBackendTester()
    success = tester.run_all_tests()
    sys.exit(0 if success else 1)