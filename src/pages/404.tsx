import { ErrorMessage } from "@components/ErrorMessage";

const NotFoundPage = () => (
	<ErrorMessage
		code={404}
		title="Page not found."
		message="Sorry, we couldn’t find the page you’re looking for."
	/>
);

export default NotFoundPage;
