
"""Konfigurasi pusat HalalChain."""
import os
from pathlib import Path

import streamlit as st

ROOT = Path(__file__).resolve().parent.parent


def get_config_value(name: str) -> str:
    """Baca konfigurasi dari Streamlit Secrets atau environment."""
    try:
        value = st.secrets.get(name, "")
        if value:
            return str(value).strip()
    except Exception:
        pass

    return os.getenv(name, "").strip()


# RPC Sepolia: Streamlit Secrets diprioritaskan.
RPC_URL = (
    get_config_value("SEPOLIA_RPC_URL")
    or get_config_value("HALALCHAIN_RPC_URL")
    or "https://rpc.sepolia.org"
)

CHAIN_ID = 11155111
CHAIN_NAME = "Sepolia Testnet"

# URL publik untuk QR Code verifikasi.
BASE_URL = get_config_value("HALALCHAIN_BASE_URL") or "http://localhost:8501"
BASE_URL = BASE_URL.rstrip("/")

DEPLOYMENT_PATH = ROOT / "deployment.json"
ARTIFACT_PATH = ROOT / "artifacts" / "contracts" / "HalalChain.sol" / "HalalChain.json"
COMPONENT_DIR = ROOT / "components" / "metamask_bridge"

# Urutan sama dengan enum Status pada HalalChain.sol.
STATUS = {
    0: ("Diajukan", "info"),
    1: ("Lolos Audit", "warn"),
    2: ("Gagal Audit", "bad"),
    3: ("Sertifikat Aktif", "ok"),
    4: ("Kedaluwarsa", "muted"),
}

DIAJUKAN, LOLOS_AUDIT, GAGAL_AUDIT, AKTIF, KEDALUWARSA = 0, 1, 2, 3, 4

CATEGORIES = [
    "Makanan & Minuman",
    "Kosmetik",
    "Farmasi",
    "Obat Tradisional",
    "Barang Gunaan",
    "Lainnya",
]

ROLE_LABEL = {
    "PENGUSAHA": "Pengusaha",
    "LPH": "LPH (Auditor)",
    "BPJPH": "BPJPH (Penerbit)",
}
