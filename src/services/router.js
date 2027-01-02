export class router {
    constructor() {
        this.routes = [
            { pattern: new URLPattern({ pathname: "/" }), callback: (match, url) => ({ name: "home", params: {}, query: {} }) },
            { pattern: new URLPattern({ pathname: "/blog/:slug?" }), callback: (match, url) => ({ name: "blog", params: { slug: match.pathname.groups.slug }, query: { tags: url.searchParams.getAll("tag"), sort: url.searchParams.getAll("sort"), creator: url.searchParams.getAll("creator") } }) },
            { pattern: new URLPattern({ pathname: "/shop/:slug?" }), callback: (match, url) => ({ name: "shop", params: { slug: match.pathname.groups.slug }, query: { tags: url.searchParams.getAll("tag"), sort: url.searchParams.getAll("sort"), creator: url.searchParams.getAll("creator") } }) },
            { pattern: new URLPattern({ pathname: "/about" }), callback: (match, url) => ({ name: "about", params: {}, query: {} }) },
            { pattern: new URLPattern({ pathname: "/FAQ" }), callback: (match, url) => ({ name: "FAQ", params: {}, query: {} }) },
            { pattern: new URLPattern({ pathname: "/zines/:slug?" }), callback: (match, url) => ({ name: "zines", params: { slug: match.pathname.groups.slug }, query: { tags: url.searchParams.getAll("tag"), sort: url.searchParams.getAll("sort"), creator: url.searchParams.getAll("creator") } }) }
        ];

        this.listeners = new Set();
        this.navigateBack = this.navigateBack.bind(this);
    }

    subscribeToRoutes(listener) {
        this.listeners.add(listener);
        listener(this.loadUri());
        return () => this.listeners.delete(listener); //returns to the subscriber a way to unsub
    }

    publishRoutes(route) {
        for (const listener of this.listeners) {
            listener(route);
        }
    }

    loadUri() {
        const url = new URL(window.location.href);

        for (const route of this.routes) {
            const match = route.pattern.exec({ pathname: url.pathname });

            if (match) {
                return route.callback(match, url);
            }
        }

        return this.uriNotFound();
    }

    uriNotFound() {
        return { name: "404", params: {}, query: {} };
    }

    navigateBack() {
        this.publishRoutes(this.loadUri());
    }

    listenForBack(listening = true) {
        if (listening) {
            window.addEventListener("popstate", this.navigateBack);
        } else {
            window.removeEventListener("popstate", this.navigateBack);
        }
    }

    navigate(uri) {
        history.pushState(null, "", uri);
        this.publishRoutes(this.loadUri());
    }
}

export function requestNavigation(element, uri) {
    //note to self: you pass 'this' for element.
    element.dispatchEvent(
        new CustomEvent("page-navigation", {
            detail: { page: uri },
            bubbles: true,
            composed: true
        })
    );
}

export function buildURI(filterParams) {
    let uri = ``;
    //todo: needs to take params and current url and build it wholisticaly, adding on or changing correctly
    //also we probably need filter params to contain what kind of filter it is.
    return uri;
}
