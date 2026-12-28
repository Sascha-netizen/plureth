from django.contrib.auth import get_user_model
from django.urls import reverse
from rest_framework import status
from rest_framework.test import APITestCase, APIClient

User = get_user_model()


class RegisterTests(APITestCase):

    def test_valid_signup_creates_user(self):
        data = {"email": "sam@example.com", "password": "green-tractor-58-lamp"}

        response = self.client.post(reverse("register"), data, format="json")

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertTrue(User.objects.filter(email="sam@example.com").exists())


    def test_duplicate_email_is_refused(self):
        User.objects.create_user(email="sam@example.com", password="green-tractor-58-lamp")
        data = {"email": "sam@example.com", "password": "green-tractor-58-lamp"}
        response = self.client.post(reverse("register"), data, format="json")

        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertEqual(User.objects.count(), 1)


    def test_weak_password_is_refused(self):
        data = {"email": "sam@example.com", "password": "weak"}
        response = self.client.post(reverse("register"), data, format="json")
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertEqual(User.objects.count(), 0)

    def test_register_without_csrf_token_is_rejected(self):
        client = APIClient(enforce_csrf_checks=True)  
    
        response = client.post(reverse("register"), data = {"email": "sam@example.com", "password": "green-tractor-58-lamp"}, format="json",)
    
        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)
        self.assertFalse(User.objects.filter(email="sam@example.com").exists())


class LoginTests(APITestCase):
    def setUp(self):
        self.user = User.objects.create_user(email="sam@example.com", password="green-tractor-58-lamp")

    def test_valid_login(self):
        data = {"email": "sam@example.com", "password": "green-tractor-58-lamp"}
        response = self.client.post(reverse("login"), data, format="json")

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn("_auth_user_id", self.client.session)

    def test_wrong_password_is_refused(self):
        data = {"email": "sam@example.com", "password": "wrong-password"}
        response = self.client.post(reverse("login"), data, format="json")

        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertNotIn("_auth_user_id", self.client.session)

    def test_unknown_email_is_refused(self):
        data = {"email": "unknown@example.com", "password": "wrong-password"}
        response = self.client.post(reverse("login"), data, format="json")

        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertNotIn("_auth_user_id", self.client.session)

    def test_login_without_csrf_token_is_refused(self):
        client = APIClient(enforce_csrf_checks=True)
        data = {"email": "sam@example.com", "password": "green-tractor-58-lamp"}
        response = client.post(reverse("login"), data, format="json")

        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)
        self.assertNotIn("_auth_user_id", client.session)


class LogoutTests(APITestCase):
    def setUp(self):
        self.user = User.objects.create_user(email="sam@example.com", password="green-tractor-58-lamp")

    def test_logout(self):
        self.client.login(email="sam@example.com", password="green-tractor-58-lamp")
        response = self.client.post(reverse("logout"))

        self.assertEqual(response.status_code, status.HTTP_204_NO_CONTENT)
        self.assertNotIn("_auth_user_id", self.client.session)

    def test_logged_out_user_is_refused(self):
        response = self.client.post(reverse("logout"))

        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)

    def test_logout_without_csrf_token_is_refused(self):
        enforce_csrf_client = APIClient(enforce_csrf_checks=True)
        enforce_csrf_client.login(email="sam@example.com", password="green-tractor-58-lamp")
        response = enforce_csrf_client.post(reverse("logout"))

        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)
        self.assertIn("_auth_user_id", enforce_csrf_client.session)


class MeTests(APITestCase):
    def setUp(self):
        self.user = User.objects.create_user(email="sam@example.com", password="green-tractor-58-lamp")

    def test_logged_in_user_gets_their_own_email(self):
        self.client.login(email="sam@example.com", password="green-tractor-58-lamp")
        response = self.client.get(reverse("me"))

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["email"], "sam@example.com")

    def test_logged_out_visitor_gets_403(self):
        response = self.client.get(reverse("me"))
        
        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)

    def test_user_can_choose_framework(self):
        self.client.login(email="sam@example.com", password="green-tractor-58-lamp")
        response = self.client.patch(reverse("me"), {"chosen_framework": "islam"}, format="json")

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.user.refresh_from_db()
        self.assertEqual(self.user.chosen_framework, "islam")
        


class CsrfTests(APITestCase):
    def test_visitor_receives_csrf_token(self):
        response = self.client.get(reverse("csrf"))

        self.assertEqual(response.status_code, status.HTTP_204_NO_CONTENT)
        self.assertIn("csrftoken", response.cookies)

    