import {
	CheckCircleIcon,
	ExclamationTriangleIcon,
	InformationCircleIcon,
	XCircleIcon,
	XMarkIcon,
} from "@heroicons/react/20/solid";
import type { Appearance } from "@utils/toasts";

type Props = {
	appearance: Appearance;
	onDismiss: () => void;
	children: React.ReactNode;
};

export const Toast = ({ appearance, onDismiss, children }: Props) => {
	return (
		<div
			role="status"
			className={`appear my-2 flex items-center justify-between rounded-lg border-l-4 ${getBorderColor400(appearance)} ${getBgColor100(appearance)}`}
		>
			<div className="flex items-center py-2 pl-4">
				<div>{renderIcon(appearance)}</div>
				<p className={`mx-4 font-medium ${getTextColor400(appearance)}`}>
					{children}
				</p>
			</div>
			<div className="py-2 pr-4">
				<button
					type="button"
					onClick={() => onDismiss()}
					className={`p-1 ${getBgColor100(appearance)} rounded-md ${getTextColor500(appearance)} ${getHoverBgColor100(
						appearance,
					)} focus:ring-2 focus:ring-offset-2 focus:outline-hidden ${getFocusRingColor100(appearance)} ${getFocusRingColor600(appearance)}`}
				>
					<span className="sr-only">Dismiss</span>
					<XMarkIcon className="h-6 w-6" />
				</button>
			</div>
		</div>
	);
};

const getBgColor100 = (appearance: Appearance) => {
	switch (appearance) {
		case "info":
			return "bg-blue-100";
		case "success":
			return "bg-green-100";
		case "warning":
			return "bg-yellow-100";
		case "error":
			return "bg-red-100";
	}
};

const getHoverBgColor100 = (appearance: Appearance) => {
	switch (appearance) {
		case "info":
			return "hover:bg-blue-100";
		case "success":
			return "hover:bg-green-100";
		case "warning":
			return "hover:bg-yellow-100";
		case "error":
			return "hover:bg-red-100";
	}
};

const getFocusRingColor100 = (appearance: Appearance) => {
	switch (appearance) {
		case "info":
			return "focus:ring-offset-bg-blue-100";
		case "success":
			return "focus:ring-offset-bg-green-100";
		case "warning":
			return "focus:ring-offset-bg-yellow-100";
		case "error":
			return "focus:ring-offset-bg-red-100";
	}
};

const getFocusRingColor600 = (appearance: Appearance) => {
	switch (appearance) {
		case "info":
			return "focus:ring-offset-bg-blue-600";
		case "success":
			return "focus:ring-offset-bg-green-600";
		case "warning":
			return "focus:ring-offset-bg-yellow-600";
		case "error":
			return "focus:ring-offset-bg-red-600";
	}
};

const getBorderColor400 = (appearance: Appearance) => {
	switch (appearance) {
		case "info":
			return "border-blue-400";
		case "success":
			return "border-green-400";
		case "warning":
			return "border-yellow-400";
		case "error":
			return "border-red-400";
	}
};

const getTextColor400 = (appearance: Appearance) => {
	switch (appearance) {
		case "info":
			return "text-blue-400";
		case "success":
			return "text-green-400";
		case "warning":
			return "text-yellow-400";
		case "error":
			return "text-red-400";
	}
};

const getTextColor500 = (appearance: Appearance) => {
	switch (appearance) {
		case "info":
			return "text-blue-500";
		case "success":
			return "text-green-500";
		case "warning":
			return "text-yellow-500";
		case "error":
			return "text-red-500";
	}
};

const renderIcon = (appearance: Appearance) => {
	switch (appearance) {
		case "info":
			return (
				<InformationCircleIcon
					className={`h-6 w-6 ${getTextColor400(appearance)}`}
				/>
			);
		case "success":
			return (
				<CheckCircleIcon className={`h-6 w-6 ${getTextColor400(appearance)}`} />
			);
		case "warning":
			return (
				<ExclamationTriangleIcon
					className={`h-6 w-6 pt-0.5 ${getTextColor400(appearance)}`}
				/>
			);
		case "error":
			return (
				<XCircleIcon className={`h-6 w-6 ${getTextColor400(appearance)}`} />
			);
	}
};
