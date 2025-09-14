type Callback = (ketQua: number) => void;

function calculate(a: number, b: number, callback: Callback): void {
  const tong: number = a + b;
  callback(tong); 
}

calculate(5, 7, (ketQua: number): void => {
  console.log("Kết quả là:", ketQua);
});
