export function merge(collection_1: number[], collection_2: number[], collection_3: number[]): number[] {

    const reversed2: number[] = [];
    for (let i = collection_2.length - 1; i >= 0; i--) {
        reversed2.push(collection_2[i]);
    }

    // merge 1&2
    const merged12 = mergeTwoList(collection_1, reversed2);

    // merge (1&2)&3
    return mergeTwoList(merged12, collection_3);
}

function mergeTwoList(list1: number[], list2: number[]): number[] {
    const result: number[] = [];

    let i = 0;
    let j = 0;

    while (i < list1.length && j < list2.length) {
        if (list1[i] <= list2[j]) {
            result.push(list1[i]);
            i++;
        } else {
            result.push(list2[j]);
            j++;
        }
    }

    while (i < list1.length) {
        result.push(list1[i]);
        i++;
    }

    while (j < list2.length) {
        result.push(list2[j]);
        j++;
    }

    return result;
}