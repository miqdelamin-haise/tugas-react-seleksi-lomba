import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";

function App() {
  const calonPeserta = [
    { nama: "Tariq", nilaiUjian: 85 },
    { nama: "Ziyad", nilaiUjian: 60 },
    { nama: "Aisyah", nilaiUjian: 92 },
    { nama: "Fulan", nilaiUjian: 70 },
    { nama: "Khadijah", nilaiUjian: 88 },
  ];

  const pesertaLolos = calonPeserta.filter((peserta) => {
    return peserta.nilaiUjian >= 80;
  });

  const daftarNamaLolos = pesertaLolos.map((peserta) => {
    return peserta.nama;
  });

  console.log("daftar peserta lolos:", daftarNamaLolos);

  const pesertaTidakLolos = calonPeserta.filter((peserta) => {
    return peserta.nilaiUjian <= 80;
  });

  const daftarNamaTidakLolos = pesertaTidakLolos.map((peserta) => {
    return peserta.nama;
  });

  console.log("Peserta Tidak Lolos:", daftarNamaTidakLolos);
  return (
    <>
      <div>
        <h1>Daftar Peserta Lolos</h1>
        <ul>
          {pesertaLolos.map((peserta, index) => (
            <li key={index}>
              {peserta.nama} - Nilai: {peserta.nilaiUjian}
            </li>
          ))}
        </ul>
        <h1>Daftar peserta Tidak Lolos</h1>
        <ul>
          {pesertaTidakLolos.map((peserta, index) => (
            <li key={index}>
              {peserta.nama} - Nilai: {peserta.nilaiUjian}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default App;
