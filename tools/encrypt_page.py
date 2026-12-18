"""Encrypt the counselor compensation section for static hosting.
Usage: python3 tools/encrypt_page.py tools/revshare-source.html 'PASSWORD' > portal/revshare.enc.json  (source kept outside the repo)
The page portal/partners.html decrypts it in the browser with the same password."""
import sys, os, json, base64
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC
from cryptography.hazmat.primitives import hashes
src, pw = sys.argv[1], sys.argv[2]
salt, iv = os.urandom(16), os.urandom(12)
iters = 310000
key = PBKDF2HMAC(algorithm=hashes.SHA256(), length=32, salt=salt, iterations=iters).derive(pw.encode())
ct = AESGCM(key).encrypt(iv, open(src, 'rb').read(), None)
b = lambda x: base64.b64encode(x).decode()
print(json.dumps({"v":1,"iter":iters,"salt":b(salt),"iv":b(iv),"ct":b(ct)}))
