import { LitElement, html } from "https://cdn.jsdelivr.net/gh/lit/dist@3/core/lit-core.min.js";
import "./components/products/product-list.js";
import "./components/cart/shopping-cart.js";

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
        return html`<h1>Welcome to Heavenly Bodies</h1>
            <shopping-cart @cart-state=${this.handleCartStateChange}></shopping-cart>
            <product-list .cartBusy=${this.cartBusy} @product-action-add=${this.passToCart}></product-list>`;
    }
}

customElements.define("store-app", StoreApp);
