const fs = require('fs')

const input = fs.readFileSync('in.dat', { encoding: 'utf8' }).trim()
const example = fs.readFileSync('eg.dat', { encoding: 'utf8' }).trim()

function main(str) {
    const freq = new Map()
    str.split("\n").map(e => parseInt(e)).forEach(e => freq.set(e, (freq.get(e) ?? 0) + 1))
    return [...freq]
            .sort((a, b) => b[1] - a[1] || a[0] - b[0])
            .reverse()
            .slice(0, 3)
            .reduce((product, [id]) => product * id, 1)
}

console.log(main(example))
console.log(main(input))