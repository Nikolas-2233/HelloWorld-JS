const circle1 = {
    radius: 5,

    getArea() {
        return Math.PI * this.radius * this.radius;
    },
    getPerimeter() {
        return 2 * Math.PI * this.radius;
    }
};

const circle2 = {
    radius: 10,

    getArea() {
        return Math.PI * this.radius * this.radius;
    },

    getPerimeter() {
        return 2 * Math.PI * this.radius;
    }
};

console.log("Круг 1, площадь:", circle1.getArea());
console.log("Круг 1, периметр:", circle1.getPerimeter());

console.log("Круг 2, площадь:", circle2.getArea());
console.log("Круг 2, периметр:", circle2.getPerimeter());