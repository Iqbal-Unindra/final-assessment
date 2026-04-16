function factorial(n) {
  if (n === 0) {
    return 1;
  } else if (n > 0 || n < 0) {
    return n * factorial(n - 1);
  } else {
    return `maaf hanya input angka`;
  }
}

// Jangan hapus kode di bawah ini!
export default factorial;
