import { LitElement, html } from "https://cdn.jsdelivr.net/gh/lit/dist@3/core/lit-core.min.js";
import { createCart, addCartLine, getCart, removeCartLine } from "../../services/shopify.js";
import "./cart-item.js";

export class ShoppingCart extends LitElement {
    static properties = {
        products: { state: true },
        loading: { state: true },
        error: { state: true },
        cart: { state: true },
        cartBusy: { state: true },
        cartError: { state: true },
        cartRestoreFailed: { state: true }
    };

    constructor() {
        super();
        this.loading = true;
        this.error = "";
        this.cart = null;
        this.cartBusy = true;
        this.cartError = "";
        this.cartRestoreFailed = false;
    }

    connectedCallback() {
        super.connectedCallback();
        this.restoreCart();
    }

    updated(changedProperties) {
        if (changedProperties.has("cartBusy")) {
            this.dispatchEvent(
                new CustomEvent("cart-state", {
                    detail: { cartBusy: this.cartBusy }
                })
            );
        }
    }

    async addToCart(variantId) {
        this.cartBusy = true;
        this.cartError = "";

        try {
            this.cart = this.cart ? await addCartLine(this.cart.id, variantId) : await createCart(variantId);
        } catch (error) {
            console.error(error);
            this.cartError = "Unable to add this item to the cart";
        } finally {
            this.cartBusy = false;
        }

        try {
            localStorage.setItem("cartId", this.cart.id);
        } catch (error) {
            console.error(error);
            this.cartError = "Item added, but the cart could not be save for later.";
        }
    }

    async removeFromCart(event) {
        this.cartBusy = true;
        this.cartError = "";

        try {
            this.cart = await removeCartLine(this.cart.id, event.detail.id);
        } catch (error) {
            console.error(error);
            this.cartError = "Unable to remove this item.";
        } finally {
            this.cartBusy = false;
        }
    }

    async restoreCart() {
        this.cartBusy = true;
        this.cartError = "";

        try {
            const cartId = localStorage.getItem("cartId");

            if (cartId) {
                const cart = await getCart(cartId);

                if (cart) {
                    this.cart = cart;
                } else {
                    localStorage.removeItem("cartId");
                    this.cartError = "your previous cart is no longer available";
                }
            }

            this.cartRestoreFailed = false;
        } catch (error) {
            console.error(error);
            this.cartRestoreFailed = true;
            this.cartError = "Unable to restore your cart. please retry.";
        } finally {
            this.cartBusy = false;
        }
    }

    render() {
        return html` ${this.cartError ? html`<p>${this.cartError}</p>` : ""} ${this.cartRestoreFailed ? html`<button ?disabled=${this.cartBusy} @click=${() => this.restoreCart()}>Retry loading cart</button>` : ""}
        ${this.cart
            ? html`<p>Cart items: ${this.cart.totalQuantity}</p>
                  <div>${this.cart.lines.nodes.map((line) => html` <cart-item .itemData=${line} .cartBusy=${this.cartBusy} @item-action-remove="${this.removeFromCart}"></cart-item> `)}</div>
                  <a href=${this.cart.checkoutUrl}>Checkout</a>`
            : ""}`;
    }
}

customElements.define("shopping-cart", ShoppingCart);
