# HalalChain Certification Network

HalalChain adalah aplikasi pendaftaran, audit, penerbitan, dan verifikasi sertifikasi halal berbasis teknologi blockchain.

## Teknologi yang Digunakan

- Python dan Streamlit
- Solidity dan Hardhat
- Web3.py dan ethers.js
- MetaMask
- Sepolia Testnet (Chain ID 11155111) untuk deployment production

## Persyaratan

Sebelum menjalankan aplikasi, pastikan perangkat sudah memiliki:

- Node.js versi 18 atau lebih baru
- Python versi 3.10 atau lebih baru
- MetaMask Extension
- Visual Studio Code

## Instalasi

1. Buka folder project melalui Visual Studio Code.
2. Buka terminal pada folder project.
3. Instal dependensi Node.js:

```bash
npm install
```

4. Buat dan aktifkan virtual environment Python (Windows):

```powershell
python -m venv .venv
.venv\Scripts\activate
```

5. Instal dependensi Python:

```bash
pip install -r requirements.txt
```

6. Kompilasi smart contract:

```bash
npx hardhat compile
```

## Cara Menjalankan Aplikasi

### Production (Streamlit Community Cloud)

Production menggunakan kontrak yang sudah di-deploy di Sepolia. Streamlit hanya menjalankan aplikasi; Streamlit tidak menjalankan node blockchain atau men-deploy kontrak secara otomatis.

1. Pastikan `deployment.json` memuat alamat kontrak Sepolia yang benar (bukan alamat dari jaringan Hardhat lokal).
2. Pada pengaturan aplikasi Streamlit Cloud, buka **Settings → Secrets** dan tambahkan:

```toml
SEPOLIA_RPC_URL = "https://ethereum-sepolia-rpc.publicnode.com"
HALALCHAIN_CONTRACT_ADDRESS = "0xc4F3cCE94296fC71379687bbFd4804322D7899bc"
HALALCHAIN_BASE_URL = "https://halalblockchain.streamlit.app"
```

`HALALCHAIN_CONTRACT_ADDRESS` mengesampingkan alamat dalam `deployment.json`, sehingga alamat production dapat diperbaiki lewat Secrets tanpa mengubah source code. Jangan masukkan private key ke Streamlit Secrets untuk sekadar membaca kontrak atau mengirim transaksi; transaksi ditandatangani melalui MetaMask.

3. Simpan Secrets, lalu restart/redeploy aplikasi Streamlit. Pastikan MetaMask pengguna berada di **Sepolia Testnet**.

Gunakan URL RPC dari penyedia yang dipercaya bila membutuhkan batas request atau stabilitas lebih baik. Alamat kontrak harus sudah memiliki bytecode pada Sepolia.

### Local development (Hardhat)

Jaringan lokal Hardhat berbeda dari Sepolia dan alamat kontrak hasil deploy lokal tidak dapat digunakan pada production.

1. Jalankan node lokal: `npm run node`.
2. Deploy ke node lokal: `npm run deploy`.
3. Tambahkan konfigurasi berikut ke `.streamlit/secrets.toml`:

```toml
HALALCHAIN_CHAIN_ID = "31337"
HALALCHAIN_RPC_URL = "http://127.0.0.1:8545"
```

4. Jalankan aplikasi: `streamlit run app.py`.

Aplikasi lokal dapat diakses di **http://localhost:8501**.

## Konfigurasi MetaMask

Untuk production, MetaMask perlu terhubung ke Sepolia Testnet (Chain ID 11155111). Untuk local development, gunakan jaringan blockchain lokal berikut:

| Konfigurasi | Nilai |
|---|---|
| Network Name | Hardhat Localhost |
| RPC URL | http://127.0.0.1:8545 |
| Chain ID | 31337 |
| Currency Symbol | ETH |

Gunakan akun pengujian dari Hardhat untuk menjalankan setiap peran dalam aplikasi.

| Akun | Peran |
|---|---|
| Account #0 | Pengusaha |
| Account #1 | LPH |
| Account #2 | BPJPH |
| Account #3 dan seterusnya | Pengusaha tambahan |

Private key akun pengujian dapat diperoleh dari output terminal Hardhat. Akun tersebut hanya digunakan pada jaringan lokal, bukan jaringan blockchain sungguhan.

**Catatan:** Jangan pernah menggunakan atau membagikan private key akun pribadi maupun akun dengan aset sungguhan.

## Alur Penggunaan Aplikasi

1. **Pengusaha:** Mendaftarkan produk dan mengunggah dokumen persyaratan sertifikasi halal.
2. **LPH:** Melakukan pemeriksaan dan audit terhadap produk yang diajukan.
3. **BPJPH:** Menerbitkan sertifikat halal untuk produk yang telah lolos audit.
4. **Pengusaha:** Melihat detail pengajuan, status sertifikasi, dan QR Code.
5. **Publik:** Melakukan verifikasi sertifikat melalui nomor sertifikat atau QR Code.

## Menghentikan Aplikasi

Untuk menghentikan aplikasi:

1. Tekan `Ctrl + C` pada terminal Streamlit.
2. Tekan `Ctrl + C` pada terminal deployment jika prosesnya masih berjalan.
3. Tekan `Ctrl + C` pada terminal blockchain.

**Catatan:** Jangan menghapus folder `chain-data` jika ingin mempertahankan data blockchain lokal yang sudah tersimpan.

---

**Repository:** https://github.com/lasiah07/blockchain-project