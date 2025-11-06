class StoreItem {
    constructor(name, price) {
    this.name = name;
    this.price = price;
    }
    getInformation() {
        return `barang ${this.name} harganya ${this.price}`
    }
}
const minyak = new StoreItem("Minyak", "45000")
console.log(minyak.getInformation());