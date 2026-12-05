import { LitElement, html } from "https://cdn.jsdelivr.net/gh/lit/dist@3/core/lit-core.min.js";

export class ProductCard extends LitElement {
    static properties = {
        error: { type: Boolean },
        product: { type: Object },
        cartBusy: { type: Boolean }
    };

    handleAddItem() {
        this.dispatchEvent(
            new CustomEvent("product-action-add", {
                detail: { id: this.product.variants.nodes[0].id },
                bubbles: true,
                composed: true
            })
        );
    }

    render() {
        return html`
            <div>
                <img src=${this.product.featuredImage?.url} alt=${this.product.featuredImage?.altText ?? this.product.title} />
                <div>/*Tags will go here*/</div>
                <h2>${this.product.title}</h2>
                <div>${this.product.description}</div>
                <div>$${this.product.variants.nodes[0].price.amount} ${this.product.variants.nodes[0].price.currencyCode}</div>
                <button ?disabled=${this.cartBusy} @click=${() => this.handleAddItem()}>Add to Cart</button>
            </div>
        `;
    }
}

customElements.define("product-card", ProductCard);
