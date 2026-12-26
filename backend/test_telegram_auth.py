import hashlib
import hmac
import time
from urllib.parse import urlencode

from app.core.config import BOT_TOKEN
from app.core.telegram_auth import verify_telegram_init_data

test_user = '{"id":123456789,"first_name":"Test","username":"test_user"}'

data = {
    "auth_date": str(int(time.time())),
    "user": test_user
}

data_check_string = "\n".join(
    f"{key}={value}"
    for key, value in sorted(data.items())
)

secret_key = hmac.new(
    key=b"WebAppData",
    msg=BOT_TOKEN.encode(),
    digestmod=hashlib.sha256
).digest()

signature = hmac.new(
    key=secret_key,
    msg=data_check_string.encode(),
    digestmod=hashlib.sha256
).hexdigest()

data["hash"] = signature

init_data = urlencode(data)

result = verify_telegram_init_data(init_data, BOT_TOKEN)

print("Telegram signature test: PASSED")
print("Test Telegram ID:", result["id"])