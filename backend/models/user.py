from werkzeug.security import check_password_hash, generate_password_hash

from models import db

VALID_ROLES = {
    "student",
    "mess_staff",
    "mess_manager",
    "hostel_warden",
    "maintenance",
    "admin",
}


class User(db.Model):
    __tablename__ = "users"

    id = db.Column(db.Integer, primary_key=True)
    full_name = db.Column(db.String(120), nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False, index=True)
    password_hash = db.Column(db.String(256), nullable=False)
    role = db.Column(db.String(50), nullable=False)

    def set_password(self, password: str) -> None:
        self.password_hash = generate_password_hash(password)

    def check_password(self, password: str) -> bool:
        return check_password_hash(self.password_hash, password)

    def to_dict(self) -> dict:
        return {
            "id": self.id,
            "full_name": self.full_name,
            "email": self.email,
            "role": self.role,
        }

    @staticmethod
    def is_valid_role(role: str) -> bool:
        return role in VALID_ROLES
