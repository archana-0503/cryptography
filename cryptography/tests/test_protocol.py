"""
SecureStego - Automated Protocol & Cryptographic Logic Verification Suite
Tests the exact bit-level embedding, extraction, framing, and boundary constraints.
"""

import struct
import unittest

MAGIC = b'STEG'
VERSION = 1
HEADER_SIZE = 37  # 4 (magic) + 1 (ver) + 16 (salt) + 12 (iv) + 4 (len)

def assemble_payload(salt: bytes, iv: bytes, ciphertext: bytes) -> bytes:
    assert len(salt) == 16, "Salt must be 16 bytes"
    assert len(iv) == 12, "IV must be 12 bytes"
    length_bytes = struct.pack('>I', len(ciphertext))
    return MAGIC + bytes([VERSION]) + salt + iv + length_bytes + ciphertext

def calculate_capacity(width: int, height: int):
    total_pixels = width * height
    total_bits = total_pixels * 3
    total_bytes = total_bits // 8
    usable_bytes = max(0, total_bytes - HEADER_SIZE)
    return total_bytes, usable_bytes

def embed_payload_into_rgba(rgba_buffer: list, payload: bytes):
    total_bits = len(payload) * 8
    bits = []
    for b in payload:
        for i in range(7, -1, -1):
            bits.append((b >> i) & 1)

    max_channels = (len(rgba_buffer) // 4) * 3
    if len(bits) > max_channels:
        raise ValueError("Payload exceeds image capacity")

    modified = list(rgba_buffer)
    bit_idx = 0
    total_pixels = len(rgba_buffer) // 4

    for p in range(total_pixels):
        base_idx = p * 4
        # Alpha is kept at 255
        modified[base_idx + 3] = 255
        for c in range(3):
            if bit_idx >= total_bits:
                break
            idx = base_idx + c
            old_val = modified[idx]
            bit = bits[bit_idx]
            bit_idx += 1
            modified[idx] = (old_val & 0xFE) | bit
        if bit_idx >= total_bits:
            break

    return modified

def extract_bytes_from_rgba(rgba_buffer: list, byte_offset: int, num_bytes: int) -> bytes:
    start_bit = byte_offset * 8
    total_bits = num_bytes * 8
    out = bytearray()
    curr_byte = 0
    bits_in_byte = 0

    for b in range(total_bits):
        bit_idx = start_bit + b
        pixel_idx = bit_idx // 3
        channel_idx = bit_idx % 3
        arr_idx = pixel_idx * 4 + channel_idx

        bit = rgba_buffer[arr_idx] & 1
        curr_byte = (curr_byte << 1) | bit
        bits_in_byte += 1

        if bits_in_byte == 8:
            out.append(curr_byte)
            curr_byte = 0
            bits_in_byte = 0

    return bytes(out)

def inspect_header(rgba_buffer: list):
    header_bytes = extract_bytes_from_rgba(rgba_buffer, 0, HEADER_SIZE)
    if header_bytes[:4] != MAGIC:
        return {"valid": False, "error": "No STEG magic header detected"}
    if header_bytes[4] != VERSION:
        return {"valid": False, "error": "Version mismatch"}
    salt = header_bytes[5:21]
    iv = header_bytes[21:33]
    length = struct.unpack('>I', header_bytes[33:37])[0]
    return {"valid": True, "salt": salt, "iv": iv, "length": length}


class TestSecureStego(unittest.TestCase):
    def test_capacity_calculation(self):
        # 500x500 image
        total_b, usable_b = calculate_capacity(500, 500)
        self.assertEqual(total_b, (500 * 500 * 3) // 8)
        self.assertEqual(usable_b, total_b - HEADER_SIZE)
        self.assertGreater(usable_b, 90000)

    def test_embedding_and_extraction(self):
        # Create a mock 100x100 RGBA image
        w, h = 100, 100
        rgba = [128] * (w * h * 4)

        salt = b'\x01' * 16
        iv = b'\x02' * 12
        ciphertext = b'ENCRYPTED_SECRET_PAYLOAD_AUTHENTICATION_TAG'
        payload = assemble_payload(salt, iv, ciphertext)

        stego_rgba = embed_payload_into_rgba(rgba, payload)
        inspection = inspect_header(stego_rgba)

        self.assertTrue(inspection["valid"])
        self.assertEqual(inspection["salt"], salt)
        self.assertEqual(inspection["iv"], iv)
        self.assertEqual(inspection["length"], len(ciphertext))

        recovered_cipher = extract_bytes_from_rgba(stego_rgba, HEADER_SIZE, inspection["length"])
        self.assertEqual(recovered_cipher, ciphertext)

    def test_invalid_magic_header(self):
        # Random non-stego image
        w, h = 50, 50
        raw_rgba = [200] * (w * h * 4)
        inspection = inspect_header(raw_rgba)
        self.assertFalse(inspection["valid"])
        self.assertIn("No STEG magic", inspection["error"])

    def test_capacity_exceeded(self):
        # Tiny 4x4 image
        w, h = 4, 4
        rgba = [128] * (w * h * 4)
        large_payload = b'A' * 100
        with self.assertRaises(ValueError):
            embed_payload_into_rgba(rgba, large_payload)


if __name__ == '__main__':
    unittest.main()
