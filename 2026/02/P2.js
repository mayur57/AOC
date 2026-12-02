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

    const count = Array(6).fill(0)
    for (const c of s) count[Number(c)]++

    let cur = 0, total = 0
    for (let i = 0; i < s.length; i++) {
        for (let d = 6; d >= 1; d--) {
            const t = (cur + d) % 6
            if (count[t] > 0) {
                count[t]--
                total += d
                cur = t
                break
            }
        }
    }
    return total
}

console.log(main(example))
console.log(main(input))
