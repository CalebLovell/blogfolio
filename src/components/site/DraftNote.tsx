// Marks text that only Caleb can write. next.config.js hides these on the live site
export const showDrafts = Boolean(process.env.SHOW_DRAFTS);

export const DraftNote = ({ children }: { children: React.ReactNode }) =>
	showDrafts ? <span className='inline-block px-3 py-1.5 text-base rounded-md bg-[#fff3b8] text-[#3d3200]'>Your words: {children}</span> : null;
