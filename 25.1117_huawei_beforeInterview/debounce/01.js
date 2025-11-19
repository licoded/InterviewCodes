function debounce(fn, delay_ms) {
    let timer = null;

    function debouncedFn() {
        if (timer !== null) {
            clearTimeout(timer);
        }
        timer = setTimeout(fn, delay_ms);
    }

    return debouncedFn;
}