import time
import hashlib
import hmac
import json
from urllib.parse import parse_qsl

def verify_telegram_init_data(init_data: str, bot_token: str) -> dict:
    if not init_data or not bot_token:
        raise ValueError("Missing Telegram authentication data")

    parsed_data = dict(parse_qsl(init_data, keep_blank_values=True))

    received_hash = parsed_data.pop("hash", None)

    if not received_hash:
        raise ValueError("Missing Telegram hash")

    data_check_string = "\n".join(
        f"{key}={value}"
        for key, value in sorted(parsed_data.items())
    )

    secret_key = hmac.new(
        key=b"WebAppData",
        msg=bot_token.encode(),
        digestmod=hashlib.sha256
    ).digest()

    calculated_hash = hmac.new(
        key=secret_key,
        msg=data_check_string.encode(),
        digestmod=hashlib.sha256
    ).hexdigest()

    if not hmac.compare_digest(calculated_hash, received_hash):
        raise ValueError("Invalid Telegram authentication data")

    auth_date = parsed_data.get("auth_date")

    if not auth_date:
        raise ValueError("Missing authentication date")

    try:
        auth_timestamp = int(auth_date)
    except ValueError:
        raise ValueError("Invalid authentication date")

    if abs(time.time() - auth_timestamp) > 86400:
        raise ValueError("Telegram authentication data has expired")

    user_data = parsed_data.get("user")

    if not user_data:
        raise ValueError("Missing Telegram user data")

    return json.loads(user_data)