import { LitElement, html } from "https://cdn.jsdelivr.net/gh/lit/dist@3/core/lit-core.min.js";

export class CartItem extends LitElement {
    static properties = {
        itemData: { type: Object },
        cartBusy: { type: Boolean }
    };

    constructor() {
        super();
        this.itemData = null;
        this.cartBusy = false;
    }

    handleRemoveItem() {
        this.dispatchEvent(
            new CustomEvent("item-action-remove", {
                detail: { id: this.itemData.id }
            })
        );
    }

    render() {
        return html`<div>
            <img src=${this.itemData.image} alt=${this.itemData.altText} />
            <div>
                <h3>${this.itemData.merchandise.title}</h3>
                <div>
                    <div>Quantity: ${this.itemData.quantity}</div>
                    <button ?disabled=${this.cartBusy} @click=${() => this.handleRemoveItem()}>Remove</button>
                </div>
            </div>
        </div>`;
    }
}

customElements.define("cart-item", CartItem);
