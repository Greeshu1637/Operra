from typing import Tuple

from models.user import User


class AuthService:
    @staticmethod
    def register(full_name: str, email: str, password: str, role: str) -> Tuple[dict, int]:
        if not all([full_name, email, password, role]):
            return {"success": False, "message": "All fields are required."}, 400

        if not User.is_valid_role(role):
            return {"success": False, "message": "Invalid role."}, 400

        if User.query.filter_by(email=email.lower()).first():
            return {"success": False, "message": "Email already registered."}, 409

        user = User(
            full_name=full_name.strip(),
            email=email.lower().strip(),
            role=role,
        )
        user.set_password(password)

        from models import db

        db.session.add(user)
        db.session.commit()

        return {
            "success": True,
            "message": "Registration successful.",
            "user": user.to_dict(),
        }, 201

    @staticmethod
    def login(email: str, password: str) -> Tuple[dict, int]:
        if not email or not password:
            return {"success": False, "message": "Email and password are required."}, 400

        user = User.query.filter_by(email=email.lower().strip()).first()

        if not user or not user.check_password(password):
            return {"success": False, "message": "Invalid email or password."}, 401

        return {
            "success": True,
            "message": "Login successful.",
            "user": user.to_dict(),
        }, 200
