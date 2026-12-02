const fs = require('fs')

const input = fs.readFileSync('in.dat', { encoding: 'utf8' }).trim()
const example = fs.readFileSync('eg.dat', { encoding: 'utf8' }).trim()

function main(str) {
    const s = str
                .replaceAll('r', 0)
                .replaceAll('o', 1)
                .replaceAll('y', 2)
                .replaceAll('g', 3)
                .replaceAll('b', 4)
                .replaceAll('v', 5)

    let cur = 0, total = 0
    for (const c of s) {
        const t = Number(c)
        total += ((t - cur + 5) % 6) + 1
        cur = t
    }
    return total
}

console.log(main(example))
console.log(main(input))
