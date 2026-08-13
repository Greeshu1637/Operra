from flask import Blueprint, jsonify, request

from services.auth_service import AuthService

auth_bp = Blueprint("auth", __name__, url_prefix="/api/auth")


@auth_bp.route("/register", methods=["POST"])
def register():
    data = request.get_json(silent=True) or {}
    response, status = AuthService.register(
        full_name=data.get("full_name"),
        email=data.get("email"),
        password=data.get("password"),
        role=data.get("role"),
    )
    return jsonify(response), status


@auth_bp.route("/login", methods=["POST"])
def login():
    data = request.get_json(silent=True) or {}
    response, status = AuthService.login(
        email=data.get("email"),
        password=data.get("password"),
    )
    return jsonify(response), status
