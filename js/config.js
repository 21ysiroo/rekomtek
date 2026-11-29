const CONFIG = {
  GAS_WEB_APP_URL: "https://script.google.com/macros/s/AKfycbymT9Gm4rC_bBWXDogTi7pTNYxLq0qJpiD--RM30BSv6Ipo7mEvSPG7ADy03iFSD97q/exec",
  STORAGE_KEY: "rekomtek_bbws_v4",
  CHECKLIST_KEY: "rekomtek_bbws_checklist_v1",
  FIELD_IDS: [
    "kementerian", "ditjen", "namaBalai", "alamatKantor",
    "tanggalSurat", "daerahIrigasi", "namaSaluran", "desaKec", "kabupaten", "koordinat",
    "namaPemilik", "nikPemilik", "pekerjaanPemilik", "hpPemilik", "alamatPemilik",
    "namaPetugas", "nipPetugas", "jabatanAtasan", "namaSaksi", "ketSaksi",
    "material", "peruntukan", "tiangSaluran", "panjangJembatan", "lebarJembatan", "freeboard",
    "wmCatatan"
  ],
  PU_LOGO_SVG: `<svg viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;display:block"><rect width="1000" height="1000" fill="#2B3E70"/><path d="M0 0 H165 V50 C340 50 465 175 465 350 C465 525 340 650 165 650 H0 Z" fill="#FFCA1A"/><path d="M550 0 H1000 V675 H950 C950 790 860 875 750 875 C640 875 550 790 550 675 Z" fill="#FFCA1A"/><path d="M52 1000 C52 862 164 750 301 750 C438 750 550 862 550 1000 Z" fill="#FFCA1A"/></svg>`
};

let currentTab = 0;
let rawPhotoDataUrl = "";
let fotoDataUrl = "";
