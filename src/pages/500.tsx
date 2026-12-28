import { ErrorMessage } from "@components/ErrorMessage";

const ServerErrorPage = () => (
	<ErrorMessage
		code={500}
		title="Something went wrong."
		message="The error has been reported. Please try again in a few minutes."
	/>
);

export default ServerErrorPage;
