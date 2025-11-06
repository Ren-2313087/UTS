class Cuti {
  constructor(nama, maxKuota) {
    this.nama = nama;
    this.maxKuota = maxKuota;
  }

  ajukan(hari) {
    if (hari > this.maxKuota) {
      return `Kuota anda tidak cukup untuk mengajukan cuti ${this.nama}`;
    }
    return `Cuti ${this.nama} selama ${hari} hari disetujui`;
  }
}

class CutiTahunan extends Cuti {
  constructor() {
    super("Tahunan", 12);
  }
}

class CutiSakit extends Cuti {
  constructor() {
    super("Sakit", 2);
  }
}

class CutiMelahirkan extends Cuti {
  constructor() {
    super("Melahirkan", 90);
  }
}

const tahunan = new CutiTahunan();
const sakit = new CutiSakit();
const melahirkan = new CutiMelahirkan();

console.log(tahunan.ajukan(5));
console.log(sakit.ajukan(3));
console.log(melahirkan.ajukan(90));


