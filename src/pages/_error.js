import * as Sentry from "@sentry/nextjs";
import NextErrorComponent from "next/error";

const ErrorPage = ({ statusCode }) => (
	<NextErrorComponent statusCode={statusCode} />
);

ErrorPage.getInitialProps = async (context) => {
	// Skips errors that aren't ours, such as a page that doesn't exist
	await Sentry.captureUnderscoreErrorException(context);
	return NextErrorComponent.getInitialProps(context);
};

export default ErrorPage;
