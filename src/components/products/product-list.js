import { LitElement, html } from "https://cdn.jsdelivr.net/gh/lit/dist@3/core/lit-core.min.js";
import { getProducts } from "../../services/shopify.js";
import "./product-card.js";

export class ProductList extends LitElement {
    static properties = {
        products: { state: true },
        loading: { state: true },
        error: { state: true },
        cartBusy: { type: Boolean }
    };

    constructor() {
        super();
        this.products = [];
        this.loading = true;
        this.error = "";
    }

    connectedCallback() {
        super.connectedCallback();
        this.loadProducts();
    }

    async loadProducts() {
        try {
            this.products = await getProducts();
        } catch (error) {
            console.log(error);
            this.error = "unable to load products";
        } finally {
            this.loading = false;
        }
    }

    render() {
        return html` ${this.loading ? html`<p>Loading Products...</p>` : ""} ${this.error ? html`<p>${this.error}</p>` : ""} ${this.products.map((product) => html`<product-card .cartBusy=${this.cartBusy} .product=${product}></product-card>`)}`;
    }
}

customElements.define("product-list", ProductList);
