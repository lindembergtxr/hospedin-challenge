export function generateID(size = 12) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
    let res = ''
    for (let i = 0; i < size; i++) {
        res += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    return res
}
