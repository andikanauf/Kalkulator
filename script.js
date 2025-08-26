function hitung(operasi) {
  let num1 = document.getElementById("num1").value;
  let num2 = document.getElementById("num2").value;

  // Validasi input angka
  if (isNaN(num1) || isNaN(num2) || num1 === "" || num2 === "") {
    document.getElementById("hasil").innerHTML = "Masukkan angka yang valid!";
    return;
  }

  num1 = parseFloat(num1);
  num2 = parseFloat(num2);
  let result;

  switch (operasi) {
    case '+':
      result = num1 + num2;
      break;
    case '-':
      result = num1 - num2;
      break;
    case '*':
      result = num1 * num2;
      break;
    case '/':
      if (num2 === 0) {
        document.getElementById("hasil").innerHTML = "Tidak bisa dibagi dengan nol!";
        return;
      }
      result = num1 / num2;
      break;
  }
  
  document.getElementById("hasil").innerHTML = "Hasil: " + result;
}
