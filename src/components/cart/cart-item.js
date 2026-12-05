import { LitElement, html } from "https://cdn.jsdelivr.net/gh/lit/dist@3/core/lit-core.min.js";

export class CartItem extends LitElement {
    static properties = {
        itemData: { state: true }
    };

    render() {
        return html`<div>
            <img src=${this.itemData.image} alt=${this.itemData.altText} />
            <div>
                <h3>${this.itemData.merchandise.title}</h3>
                <div>
                    <div>Quantity: ${this.itemData.quantity}</div>
                    <button ?disabled=${this.cartBusy} @click=${() => this.removeFromCart(line.id)}>Remove</button>
                </div>
            </div>
        </div>`;
    }
}

customElements.define("cart-item", CartItem);
