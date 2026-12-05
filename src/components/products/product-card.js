import { LitElement, html } from "https://cdn.jsdelivr.net/gh/lit/dist@3/core/lit-core.min.js";

class ProductCard extends LitElement {
    static properties = {
        error: { state: true },
        product: { state: true }
    };

    render() {
        return html`
            <div>
                <img src=${this.product.product.image} alt=${this.product.imageAltText ?? this.product.title} />
                <div>/*Tags will go here*/</div>
                <h2>${this.product.title}</h2>
                <div>${this.product.description}</div>
                <div>${this.product.price}${this.product.currencyCode}</div>
            </div>
        `;
    }
}

customElements.define("product-card", ProductCard);
