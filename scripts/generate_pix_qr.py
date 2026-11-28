"""Generate a local QR from the merchant's bank-issued PIX copy-and-paste code."""
import os
from pathlib import Path
import qrcode
from qrcode.image.svg import SvgPathImage

payload = os.environ["PIX_PAYLOAD"].strip()
if not payload.startswith("000201") or len(payload) > 1000 or payload[-8:-4] != "6304":
    raise SystemExit("Configure a valid bank-issued PIX copy-and-paste payload.")
crc = 0xFFFF
for byte in payload[:-4].encode("utf-8"):
    crc ^= byte << 8
    for _ in range(8):
        crc = ((crc << 1) ^ 0x1021 if crc & 0x8000 else crc << 1) & 0xFFFF
if payload[-4:].upper() != f"{crc:04X}":
    raise SystemExit("PIX payload checksum mismatch.")
target = Path("public/images/pix-payment.svg")
target.parent.mkdir(parents=True, exist_ok=True)
qr = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_M, border=4)
qr.add_data(payload)
qr.make(fit=True)
qr.make_image(image_factory=SvgPathImage).save(str(target))
