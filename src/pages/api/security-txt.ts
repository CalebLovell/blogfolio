import type { NextApiRequest, NextApiResponse } from "next";

const VALID_FOR_MS = 1000 * 60 * 60 * 24 * 180;

/** Served at /.well-known/security.txt. The format requires an expiry date, so it's made on request and never goes stale */
const handler = (_: NextApiRequest, res: NextApiResponse) => {
	const expires = new Date(Date.now() + VALID_FOR_MS).toISOString();
	res.setHeader("Content-Type", "text/plain; charset=utf-8");
	res.setHeader("Cache-Control", "public, s-maxage=86400");
	res.send(
		[
			"Contact: https://www.caleblovell.com/contact",
			`Expires: ${expires}`,
			"Preferred-Languages: en",
			"Canonical: https://www.caleblovell.com/.well-known/security.txt",
			"",
		].join("\n"),
	);
};

export default handler;
