"use strict";
// Array manipulation utilities
Object.defineProperty(exports, "__esModule", { value: true });
exports.paginate = exports.minMax = exports.average = exports.sum = exports.range = exports.moveItem = exports.arraysEqual = exports.union = exports.difference = exports.intersection = exports.flatten = exports.randomItem = exports.sample = exports.shuffle = exports.partition = exports.filterMap = exports.findBy = exports.sortBy = exports.groupBy = exports.uniqueBy = exports.unique = exports.chunk = void 0;
// Chunk array into smaller arrays
const chunk = (array, size) => {
    const chunks = [];
    for (let i = 0; i < array.length; i += size) {
        chunks.push(array.slice(i, i + size));
    }
    return chunks;
};
exports.chunk = chunk;
// Remove duplicates from array
const unique = (array) => {
    return Array.from(new Set(array));
};
exports.unique = unique;
// Remove duplicates by key
const uniqueBy = (array, keyFn) => {
    const seen = new Set();
    return array.filter(item => {
        const key = keyFn(item);
        if (seen.has(key)) {
            return false;
        }
        seen.add(key);
        return true;
    });
};
exports.uniqueBy = uniqueBy;
// Group array by key
const groupBy = (array, keyFn) => {
    return array.reduce((groups, item) => {
        const key = keyFn(item);
        if (!groups[key]) {
            groups[key] = [];
        }
        groups[key].push(item);
        return groups;
    }, {});
};
exports.groupBy = groupBy;
// Sort array by multiple keys
const sortBy = (array, ...keyFns) => {
    return [...array].sort((a, b) => {
        for (const keyFn of keyFns) {
            const aVal = keyFn(a);
            const bVal = keyFn(b);
            if (aVal < bVal)
                return -1;
            if (aVal > bVal)
                return 1;
        }
        return 0;
    });
};
exports.sortBy = sortBy;
// Find item by key
const findBy = (array, keyFn, value) => {
    return array.find(item => keyFn(item) === value);
};
exports.findBy = findBy;
// Filter and map in one operation
const filterMap = (array, fn) => {
    const result = [];
    for (const item of array) {
        const mapped = fn(item);
        if (mapped != null) {
            result.push(mapped);
        }
    }
    return result;
};
exports.filterMap = filterMap;
// Partition array based on predicate
const partition = (array, predicate) => {
    const truthy = [];
    const falsy = [];
    for (const item of array) {
        if (predicate(item)) {
            truthy.push(item);
        }
        else {
            falsy.push(item);
        }
    }
    return [truthy, falsy];
};
exports.partition = partition;
// Shuffle array
const shuffle = (array) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
};
exports.shuffle = shuffle;
// Sample random items from array
const sample = (array, count) => {
    if (count >= array.length)
        return (0, exports.shuffle)(array);
    const shuffled = (0, exports.shuffle)(array);
    return shuffled.slice(0, count);
};
exports.sample = sample;
// Get random item from array
const randomItem = (array) => {
    if (array.length === 0)
        return undefined;
    return array[Math.floor(Math.random() * array.length)];
};
exports.randomItem = randomItem;
// Flatten nested arrays
const flatten = (array) => {
    return array.reduce((flat, item) => {
        return flat.concat(Array.isArray(item) ? (0, exports.flatten)(item) : item);
    }, []);
};
exports.flatten = flatten;
// Intersection of two arrays
const intersection = (array1, array2) => {
    const set2 = new Set(array2);
    return array1.filter(item => set2.has(item));
};
exports.intersection = intersection;
// Difference between two arrays
const difference = (array1, array2) => {
    const set2 = new Set(array2);
    return array1.filter(item => !set2.has(item));
};
exports.difference = difference;
// Union of two arrays
const union = (...arrays) => {
    return (0, exports.unique)((0, exports.flatten)(arrays));
};
exports.union = union;
// Check if arrays are equal
const arraysEqual = (array1, array2) => {
    if (array1.length !== array2.length)
        return false;
    return array1.every((item, index) => item === array2[index]);
};
exports.arraysEqual = arraysEqual;
// Move item in array
const moveItem = (array, fromIndex, toIndex) => {
    const result = [...array];
    const [removed] = result.splice(fromIndex, 1);
    result.splice(toIndex, 0, removed);
    return result;
};
exports.moveItem = moveItem;
// Create range array
const range = (start, end, step = 1) => {
    const result = [];
    for (let i = start; i < end; i += step) {
        result.push(i);
    }
    return result;
};
exports.range = range;
// Sum array of numbers
const sum = (numbers) => {
    return numbers.reduce((total, num) => total + num, 0);
};
exports.sum = sum;
// Average of array of numbers
const average = (numbers) => {
    if (numbers.length === 0)
        return 0;
    return (0, exports.sum)(numbers) / numbers.length;
};
exports.average = average;
// Min and max of array
const minMax = (numbers) => {
    if (numbers.length === 0)
        return null;
    return {
        min: Math.min(...numbers),
        max: Math.max(...numbers),
    };
};
exports.minMax = minMax;
// Paginate array
const paginate = (array, page, pageSize) => {
    const total = array.length;
    const totalPages = Math.ceil(total / pageSize);
    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const data = array.slice(startIndex, endIndex);
    return {
        data,
        pagination: {
            page,
            pageSize,
            total,
            totalPages,
            hasNext: page < totalPages,
            hasPrev: page > 1,
        },
    };
};
exports.paginate = paginate;
//# sourceMappingURL=array.js.map