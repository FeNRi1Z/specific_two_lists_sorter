import { merge } from "../src/main";

describe("merge function", () => {
    test("equal length case", () => {
        const l1: number[] = [1, 2, 3, 4, 5]
        const l2: number[] = [10, 9, 8, 7, 6]
        const l3: number[] = [11, 12, 13, 14, 15]

        expect(merge(l1, l2, l3)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15])
    })

    test("not equal length case", () => {
        const l1: number[] = [1, 5]
        const l2: number[] = [10, 9, 8]
        const l3: number[] = [11, 13, 14, 15]

        expect(merge(l1, l2, l3)).toEqual([1, 5, 8, 9, 10, 11, 13, 14, 15])
    })

    test("all empty case", () => {
        const l1: number[] = []
        const l2: number[] = []
        const l3: number[] = []

        expect(merge(l1, l2, l3)).toEqual([])
    })

    test("some empty case", () => {
        const l1: number[] = []
        const l2: number[] = [10, 9, 8, 7, 6]
        const l3: number[] = []

        expect(merge(l1, l2, l3)).toEqual([6, 7, 8, 9, 10])
    })

    test("single element case", () => {
        const l1: number[] = [11]
        const l2: number[] = [3]
        const l3: number[] = [9]

        expect(merge(l1, l2, l3)).toEqual([3, 9, 11])
    })

    test("negative case", () => {
        const l1: number[] = [0, 2, 3]
        const l2: number[] = [9, 5, -7]
        const l3: number[] = [-2, -1, 10]

        expect(merge(l1, l2, l3)).toEqual([-7, -2, -1, 0, 2, 3, 5, 9, 10])
    })

    test("all duplicate case", () => {
        const l1: number[] = [1, 1, 1]
        const l2: number[] = [1, 1, 1]
        const l3: number[] = [1, 1, 1]

        expect(merge(l1, l2, l3)).toEqual([1, 1, 1, 1, 1, 1, 1, 1, 1])
    })

    test("some duplicate case", () => {
        const l1: number[] = [1, 1, 2]
        const l2: number[] = [5, 4, 4]
        const l3: number[] = [1, 6, 10]

        expect(merge(l1, l2, l3)).toEqual([1, 1, 1, 2, 4, 4, 5, 6, 10])
    })
})