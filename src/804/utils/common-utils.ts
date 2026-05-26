let lastClickAt: Date = new Date();

export function isClickQuick1Second() {
    const currentTime = new Date();
    const timeDifference = currentTime.getTime() - lastClickAt.getTime();
    const interval = 1000;
    if (timeDifference > interval) {
        lastClickAt = currentTime;
        return false;
    }
    return true;
}

export function isNewUndo() {
    const currentTime = new Date();
    const timeDifference = currentTime.getTime() - lastClickAt.getTime();
    lastClickAt = currentTime;
    const interval = 500;
    if (timeDifference > interval) {
        return true;
    }
    return false;
}