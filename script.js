let saldo = 0;

function updateSaldo() {
  document.getElementById("saldo").innerText = saldo;
}

function addHistory(text) {
  document.getElementById("history").innerHTML += "<p>• " + text + "</p>";
}

function topUp() {
  let val = parseInt(document.getElementById("topupInput").value);

  if (!val || val <= 0) {
    alert("Masukkan nominal valid!");
    return;
  }

  saldo += val;
  updateSaldo();
  addHistory("Top Up +Rp " + val);
  document.getElementById("topupInput").value = "";
}

function transfer() {
  let nama = document.getElementById("nama").value;
  let val = parseInt(document.getElementById("transferInput").value);

  if (!nama || !val) {
    alert("Isi data lengkap!");
    return;
  }

  if (val > saldo) {
    alert("Saldo tidak cukup!");
    return;
  }

  saldo -= val;
  updateSaldo();
  addHistory("Transfer Rp " + val + " ke " + nama);

  document.getElementById("nama").value = "";
  document.getElementById("transferInput").value = "";
}

function fitur(nama) {
  alert("Fitur " + nama + " dibuka (demo)");
}