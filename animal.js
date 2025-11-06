class Animal {
    constructor(name, type) {
        this.name = name;
        this.type = type;
    }
    makeSound() {
        return `hewan ini namanya ${this.name} bunyinya ${this.type}`
    } 
}
const anjing = new Animal("Anjing","Guk Guk")
console.log(anjing.makeSound());