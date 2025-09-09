function tambahData() {
  let nama = document.getElementById("nama").value;
  let umur = document.getElementById("umur").value;
  let asal = document.getElementById("asal").value;
  let tglLahir = document.getElementById("tglLahir").value;

  if (nama === "" || umur === "" || asal === "" || tglLahir === "") {
    alert("Harap isi semua data!");
    return;
  }

  let table = document.getElementById("dataTabel");
  let row = table.insertRow();

  row.insertCell(0).innerText = nama;
  row.insertCell(1).innerText = umur;
  row.insertCell(2).innerText = asal;
  row.insertCell(3).innerText = tglLahir;

  let aksi = row.insertCell(4);
  aksi.innerHTML = `
    <button class="aksi-btn btn-edit" onclick="editData(this)">Edit</button>
    <button class="aksi-btn btn-hapus" onclick="hapusData(this)">Hapus</button>
  `;

  document.getElementById("nama").value = "";
  document.getElementById("umur").value = "";
  document.getElementById("asal").value = "";
  document.getElementById("tglLahir").value = "";
}

function hapusData(btn) {
  let row = btn.parentElement.parentElement;
  row.remove();
}

function editData(btn) {
  let row = btn.parentElement.parentElement;
  let nama = row.cells[0].innerText;
  let umur = row.cells[1].innerText;
  let asal = row.cells[2].innerText;
  let tglLahir = row.cells[3].innerText;

  document.getElementById("nama").value = nama;
  document.getElementById("umur").value = umur;
  document.getElementById("asal").value = asal;
  document.getElementById("tglLahir").value = tglLahir;

  row.remove();
}
