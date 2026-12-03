function countOccurrences(arr) {
    return arr.reduce((acc, curr) => {
        acc[curr] = (acc[curr] || 0) + 1;
        return acc;
    }, {});
}

const meyveler = ["elma", "muz", "elma", "portakal", "muz", "elma"];
console.log(countOccurrences(meyveler));