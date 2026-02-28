document.addEventListener("DOMContentLoaded", function () {

  const form = document.getElementById("orderForm");
  const reviewBox = document.getElementById("reviewBox");
  const confirmCheck = document.getElementById("confirmCheck");
  const kirimBtn = document.getElementById("kirimBtn");

  const reviewNama = document.getElementById("reviewNama");
  const reviewPesanan = document.getElementById("reviewPesanan");
  const reviewAlamat = document.getElementById("reviewAlamat");
  const reviewCatatan = document.getElementById("reviewCatatan");
  const reviewTime = document.getElementById("reviewTime");

  // "Pesan Sekarang"
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const nama = form.querySelector("input[type='text']").value;
    const alamat = form.querySelectorAll("textarea")[0].value;
    const catatan = form.querySelectorAll("textarea")[1].value;

    let pesananList = [];

    // ambil semua checkbox
    const checkboxes = form.querySelectorAll("input[type='checkbox']");
    checkboxes.forEach(function (checkbox) {
      if (checkbox.checked && checkbox.id !== "confirmCheck") {
        const label = checkbox.parentElement.innerText.split("➥")[0].trim();
        pesananList.push(label);
      }
    });

    if (nama === "" || pesananList.length === 0) {
      alert("Boleh diisi nama dan pilih minimal 1 menu yaa.");
      return;
    }

    // isi review
    reviewNama.textContent = nama;
    reviewPesanan.textContent = pesananList.join(", ");
    reviewAlamat.textContent = alamat || "-";
    reviewCatatan.textContent = catatan || "-";
    reviewTime.textContent = new Date().toLocaleString("id-ID");

    reviewBox.style.display = "block";

    // scroll ke review
    reviewBox.scrollIntoView({ behavior: "smooth" });
  });

  // checklist tombol Kirim
  confirmCheck.addEventListener("change", function () {
    if (confirmCheck.checked) {
      kirimBtn.style.display = "inline-block";
    } else {
      kirimBtn.style.display = "none";
    }
  });

  // kirim pesanan
  kirimBtn.addEventListener("click", function () {
    alert("Yeay, pesananmu telah berhasil dibuat! Silakan ditunggu yaa.");

    // reset semua
    form.reset();
    reviewBox.style.display = "none";
    kirimBtn.style.display = "none";
  });

});