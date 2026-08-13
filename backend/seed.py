"""Seed demo users into operra.db if they do not already exist."""

from models import db
from models.user import User

DEMO_USERS = [
    {
        "full_name": "Demo Student",
        "email": "student@operra.com",
        "password": "student123",
        "role": "student",
    },
    {
        "full_name": "Demo Admin",
        "email": "admin@operra.com",
        "password": "admin123",
        "role": "admin",
    },
    {
        "full_name": "Demo Mess Manager",
        "email": "manager@operra.com",
        "password": "manager123",
        "role": "mess_manager",
    },
]


def seed_demo_users():
    created = 0
    for entry in DEMO_USERS:
        if User.query.filter_by(email=entry["email"]).first():
            continue

        user = User(
            full_name=entry["full_name"],
            email=entry["email"],
            role=entry["role"],
        )
        user.set_password(entry["password"])
        db.session.add(user)
        created += 1

    if created:
        db.session.commit()

    return created


if __name__ == "__main__":
    from app import create_app

    app = create_app()
    with app.app_context():
        count = seed_demo_users()
        print(f"Seeded {count} demo user(s).")
