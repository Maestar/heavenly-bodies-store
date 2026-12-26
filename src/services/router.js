export function addPageHistory(url) {
    history.pushState(null, "", url);
}

export function handleBackNavigation() {
    //listen for pop event and handle it
}
