"""Konfigurasi pusat HalalChain."""
import os
from pathlib import Path

import streamlit as st

ROOT = Path(__file__).resolve().parent.parent


def _config_value(name: str) -> str:
    """Baca konfigurasi dari Streamlit Secrets, lalu environment."""
    try:
        value = st.secrets.get(name, "")
    except FileNotFoundError:
        value = ""
    return str(value or os.getenv(name, "")).strip()


RPC_URL = (
    _config_value("SEPOLIA_RPC_URL")
    or _config_value("HALALCHAIN_RPC_URL")
    or (
        "http://127.0.0.1:8545"
        if _config_value("HALALCHAIN_CHAIN_ID") == "31337"
        else "https://ethereum-sepolia-rpc.publicnode.com"
    )
)
CONTRACT_ADDRESS = _config_value("HALALCHAIN_CONTRACT_ADDRESS") or None
CHAIN_ID = int(_config_value("HALALCHAIN_CHAIN_ID") or "11155111")
CHAIN_NAME = {
    31337: "Hardhat Localhost",
    11155111: "Sepolia Testnet",
}.get(CHAIN_ID, f"Chain {CHAIN_ID}")
# Dipakai untuk membuat tautan pada QR Code verifikasi publik.
BASE_URL = (_config_value("HALALCHAIN_BASE_URL") or "http://localhost:8501").rstrip("/")

DEPLOYMENT_PATH = ROOT / "deployment.json"
ARTIFACT_PATH = ROOT / "artifacts" / "contracts" / "HalalChain.sol" / "HalalChain.json"
COMPONENT_DIR = ROOT / "components" / "metamask_bridge"

# Urutan sama dengan enum Status pada HalalChain.sol
STATUS = {
    0: ("Diajukan", "info"),
    1: ("Lolos Audit", "warn"),
    2: ("Gagal Audit", "bad"),
    3: ("Sertifikat Aktif", "ok"),
    4: ("Kedaluwarsa", "muted"),
}
DIAJUKAN, LOLOS_AUDIT, GAGAL_AUDIT, AKTIF, KEDALUWARSA = 0, 1, 2, 3, 4

CATEGORIES = ["Makanan & Minuman", "Kosmetik", "Farmasi", "Obat Tradisional", "Barang Gunaan", "Lainnya"]

ROLE_LABEL = {"PENGUSAHA": "Pengusaha", "LPH": "LPH (Auditor)", "BPJPH": "BPJPH (Penerbit)"}
