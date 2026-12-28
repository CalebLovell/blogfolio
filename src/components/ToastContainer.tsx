import { Toast } from "@components/Toast";
import { useToasts } from "@utils/toasts";

export const ToastContainer = () => {
	const toasts = useToasts((state) => state.toasts);
	const removeToast = useToasts((state) => state.removeToast);
	return (
		<div
			className={`fixed bottom-0 z-50 flex max-h-full w-full items-center justify-center overflow-hidden pb-2 ${
				toasts.length ? "pointer-events-auto" : "pointer-events-none"
			}`}
		>
			<div className="w-full max-w-6xl px-3 md:px-4" aria-live="polite">
				{toasts.map((toast) => (
					<Toast
						key={toast.id}
						appearance={toast.appearance}
						onDismiss={() => removeToast(toast.id)}
					>
						{toast.message}
					</Toast>
				))}
			</div>
		</div>
	);
};
