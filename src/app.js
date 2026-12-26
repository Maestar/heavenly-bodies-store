import { LitElement, html } from "https://cdn.jsdelivr.net/gh/lit/dist@3/core/lit-core.min.js";
import "./components/products/product-list.js";
import "./components/cart/shopping-cart.js";
import "./components/header/site-header.js";
import "./pages/about-page.js";
import "./pages/blog-page.js";
import "./pages/faq-page.js";
import "./pages/home-page.js";
import "./pages/shop-page.js";
import "./pages/zines-page.js";
import "./pages/not-found-page.js";

class StoreApp extends LitElement {
    static properties = {
        cartBusy: { type: Boolean },
        currentPage: { type: String }
    };

    constructor() {
        super();
        this.cartBusy = true;
        this.handleBackNavigation = this.handleBackNavigation.bind(this);
    }

    connectedCallback() {
        super.connectedCallback();
        this.currentPage = window.location.pathname;
        window.addEventListener("popstate", this.handleBackNavigation);
    }

    disconnectedCallback() {
        super.disconnectedCallback();
        window.removeEventListener("popstate", this.handleBackNavigation);
    }

    async passToCart(event) {
        //needs a try catch and also to check if cart exists before calling this.
        await this.renderRoot.querySelector("shopping-cart").addToCart(event.detail.id);
    }

    handleCartStateChange(event) {
        this.cartBusy = event.detail.cartBusy;
    }

    handlePageNavigation(event) {
        this.currentPage = event.detail.page;
    }

    handleBackNavigation() {
        this.currentPage = window.location.pathname;
    }

    displayActivePage() {
        switch (this.currentPage) {
            case "/blog":
                return html`<blog-page></blog-page>`;
            case "/shop":
                return html`<shop-page></shop-page>`;
            case "/zines":
                return html`<zines-page></zines-page>`;
            case "/FAQ":
                return html`<faq-page></faq-page>`;
            case "/about":
                return html`<about-page></about-page>`;
            case "/":
                return html`<home-page></home-page>`;
            default:
                return html`<not-found-page></not-found-page>`;
        }
    }

    render() {
        return html` <site-header @page-navigation=${this.handlePageNavigation}></site-header>
            ${this.displayActivePage()}
            <shopping-cart @cart-state=${this.handleCartStateChange}></shopping-cart>
            <site-footer></site-footer>`;
    }
}

customElements.define("store-app", StoreApp);
