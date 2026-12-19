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

class StoreApp extends LitElement {
    static properties = {
        cartBusy: { type: Boolean }
    };

    constructor() {
        super();
        this.cartBusy = true;
    }

    connectedCallback() {
        super.connectedCallback();
    }

    async passToCart(event) {
        //needs a try catch and also to check if cart exists before calling this.
        await this.renderRoot.querySelector("shopping-cart").addToCart(event.detail.id);
    }

    handleCartStateChange(event) {
        this.cartBusy = event.detail.cartBusy;
    }

    render() {
        return html` <site-header></site-header>
            <home-page></home-page>
            <blog-page></blog-page>
            <shop-page></shop-page>
            <zines-page></zines-page>
            <faq-page></faq-page>
            <about-page></about-page>
            <shopping-cart @cart-state=${this.handleCartStateChange}></shopping-cart>
            <site-footer></site-footer>`;
    }
}

customElements.define("store-app", StoreApp);
