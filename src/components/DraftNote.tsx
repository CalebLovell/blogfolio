// Marks text that only Caleb can write. next.config.js hides these on the live site
export const showDrafts = Boolean(process.env.SHOW_DRAFTS);

export const DraftNote = ({ children }: { children: React.ReactNode }) =>
	showDrafts ? <p className='p-3 text-sm text-gray-400 border border-gray-500 border-dashed rounded-md'>Your words: {children}</p> : null;
