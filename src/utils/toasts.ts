import { create } from "zustand";

export type Appearance = `info` | `success` | `warning` | `error`;

type ToastState = {
	toasts: { id: number; message: string; appearance: Appearance }[];
	addToast: (message: string, appearance: Appearance) => void;
	removeToast: (id: number) => void;
};

const DISMISS_AFTER_MS = 10000;
let nextId = 0;

export const useToasts = create<ToastState>((set, get) => ({
	toasts: [],
	addToast: (message, appearance) => {
		const id = nextId++;
		set((state) => ({
			toasts: [...state.toasts, { id, message, appearance }],
		}));
		setTimeout(() => get().removeToast(id), DISMISS_AFTER_MS);
	},
	removeToast: (id) =>
		set((state) => ({
			toasts: state.toasts.filter((toast) => toast.id !== id),
		})),
}));
