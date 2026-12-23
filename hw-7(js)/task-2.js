function filterByPrefix(arr, prefix) {
    const lowerPrefix = prefix.toLowerCase();
    const result = [];

    for (const item of arr) {
        if (item.toLowerCase().startsWith(lowerPrefix)) {
            result.push(item);
        }
    }

    return result;
}