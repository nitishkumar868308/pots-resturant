import { menuItems as initialMenu } from "@/data/menu";

const read = (key, fallback = []) => {
    if (typeof window === "undefined") return fallback;

    try {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : fallback;
    } catch {
        return fallback;
    }
};

const write = (key, value) => {
    if (typeof window !== "undefined") {
        localStorage.setItem(key, JSON.stringify(value));
    }
};

export const getMenu = () => read("pk-menu", initialMenu);
export const saveMenu = (items) => write("pk-menu", items);

export const getCart = () => read("pk-cart", []);
export const saveCart = (items) => {
    write("pk-cart", items);
    if (typeof window !== "undefined") {
        window.dispatchEvent(new Event("pk-cart-updated"));
    }
};

export const addToCart = (item) => {
    const cart = getCart();
    const existing = cart.find((entry) => entry.id === item.id);

    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...item, quantity: 1 });
    }

    saveCart(cart);
};

export const getOrders = () => read("pk-orders", []);
export const saveOrders = (items) => write("pk-orders", items);

export const getReservations = () => read("pk-reservations", []);
export const saveReservations = (items) => write("pk-reservations", items);

export const getMessages = () => read("pk-messages", []);
export const saveMessages = (items) => write("pk-messages", items);

export const getCustomers = () => read("pk-customers", []);
export const saveCustomers = (items) => write("pk-customers", items);

export const money = (amount) =>
    new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
    }).format(Number(amount || 0));