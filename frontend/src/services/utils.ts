

export default function getPaging(firstParam: boolean, page?: number, pageSize?: number,) {
    let toReturn = ""

    if (typeof page !== 'undefined') {
        toReturn = "page=" + page
        if (typeof pageSize !== 'undefined') {
            toReturn = toReturn + "&size=" + pageSize
        }
        if (firstParam) {
            toReturn = "?" + toReturn
        } else {
            toReturn = "&" + toReturn
        }
    } else if (typeof pageSize !== 'undefined') {
        toReturn = "size=" + pageSize
        if (firstParam) {
            toReturn = "?" + toReturn
        } else {
            toReturn = "&" + toReturn
        }
    }

    return toReturn
}