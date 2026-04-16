// 1. Menyeleksi elemen form dan area hasil
const formKalkulator = document.getElementById('form-kalkulator');
const areaHasil = document.getElementById('hasil-kalkulasi');
const teksRincian = document.getElementById('teks-rincian');
const teksTotal = document.getElementById('teks-total');

// 2. Menambahkan Event Listener
formKalkulator.addEventListener('submit', function(event) {
    // Mencegah halaman ter-refresh otomatis
    event.preventDefault(); 
    
    // Proses selanjutnya akan ditulis di sini...
    // (Lanjutan di dalam event listener...)
    
    // Mengambil nilai dari form dan mengubahnya menjadi tipe data angka (Number)
    const jumlahOrang = parseInt(document.getElementById('jumlah-orang').value);
    const lamaHari = parseInt(document.getElementById('lama-hari').value);
    const hargaPaket = parseInt(document.getElementById('paket-wisata').value);

    // Validasi Logika
    if (jumlahOrang <= 0 || lamaHari <= 0) {
        alert("Jumlah orang dan lama hari tidak boleh kurang dari 1!");
        return; // Menghentikan eksekusi kode di bawahnya
    }
    // Kalkulasi Biaya Dasar
    let totalBiaya = jumlahOrang * lamaHari * hargaPaket;
    let pesanDiskon = "";

    // Penerapan Aturan Bisnis (Diskon 10% jika lebih dari 5 orang)
    if (jumlahOrang > 5) {
        const nilaiDiskon = totalBiaya * 0.10;
        totalBiaya = totalBiaya - nilaiDiskon;
        pesanDiskon = `<br><span class="alert-diskon">Selamat! Anda mendapatkan diskon Rombongan 10%</span>`;
    }
    // Menghapus class 'hidden' agar area hasil terlihat
    areaHasil.classList.remove('hidden');

    // Menuliskan hasil ke dalam HTML (DOM Manipulation)
    teksRincian.innerHTML = 'Paket untuk ' + jumlahOrang + ' orang selama ' + lamaHari + ' hari. ' + pesanDiskon;
    
    // Memformat angka menjadi Rupiah (Opsional untuk pengayaan)
    const formatRupiah = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(totalBiaya);
    
    teksTotal.innerText = 'Total Biaya: ${formatRupiah}';
});
