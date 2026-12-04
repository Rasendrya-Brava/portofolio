<?php
// Mengambil data yang dikirim dari form kontak di index.html
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $nama  = htmlspecialchars($_POST['name'] ?? 'Pengunjung');
    $email = htmlspecialchars($_POST['email'] ?? '-');
    $pesan = htmlspecialchars($_POST['message'] ?? '-');

    // Simpan otomatis ke file pesan_masuk.txt di folder proyek
    $catatan = "[" . date("d-m-Y H:i:s") . "] Dari: $nama ($email) | Pesan: $pesan\n";
    file_put_contents("pesan_masuk.txt", $catatan, FILE_APPEND);
} else {
    // Jika diakses langsung tanpa lewat form, kembalikan ke index.html
    header("Location: index.html");
    exit;
}
?>
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Pesan Terkirim | Rasendrya</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <section class="hero" style="min-height: 80vh; display: flex; flex-direction: column; justify-content: center; align-items: center;">
        <div class="status-pill">✅ Pesan Diterima oleh Server PHP</div>
        <h1>Terima Kasih, <span class="gradient-text"><?php echo $nama; ?></span>!</h1>
        <p class="bio" style="margin-bottom: 1rem;">
            Pesan kamu dengan alamat email <strong><?php echo $email; ?></strong> berhasil diproses:
        </p>
        <div class="card" style="max-width: 500px; width: 100%; margin-bottom: 2rem;">
            <p style="margin-bottom: 0; font-style: italic;">"<?php echo nl2br($pesan); ?>"</p>
        </div>
        <a href="index.html" class="btn-primary">← Kembali ke Portofolio</a>
    </section>
</body>
</html>