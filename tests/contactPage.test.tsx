// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Contact from 'pages/contact';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';

const mutate = vi.hoisted(() => vi.fn());
vi.mock(`api/sendEmail`, () => ({ useSendEmail: () => ({ mutate, isPending: false }) }));
vi.mock(`@components/site/SiteLayout`, () => ({
	container: ``,
	SiteLayout: ({ children }) => <div>{children}</div>,
	PageTitle: ({ children }) => <div>{children}</div>,
}));

beforeEach(() => {
	mutate.mockReset();
});
afterEach(cleanup);

const fillInAndSubmit = async () => {
	await userEvent.type(screen.getByLabelText(`Name`), `Ana`);
	await userEvent.type(screen.getByLabelText(`Email`), `ana@example.com`);
	await userEvent.type(screen.getByLabelText(`Message`), `Hello`);
	await userEvent.click(screen.getByRole(`button`, { name: `Send message` }));
};

it(`can be sent without choosing a topic`, async () => {
	render(<Contact />);
	await fillInAndSubmit();
	expect(mutate.mock.calls[0][0]).toMatchObject({ name: `Ana`, prompt: `No topic chosen` });
});

it(`sends the chosen topic`, async () => {
	render(<Contact />);
	await userEvent.click(screen.getByLabelText(`I'd like to work with you`));
	await fillInAndSubmit();
	expect(mutate.mock.calls[0][0].prompt).toBe(`I'd like to work with you`);
});
