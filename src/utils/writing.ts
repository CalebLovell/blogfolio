import type { Blog } from 'pages/blog';

export type WritingGroup = `Projects` | `Places` | `Notes`;

// Kept here rather than in the posts, so that regrouping them never touches what they say
const groups: Record<string, { group: WritingGroup; project?: string; unlisted?: boolean }> = {
	'going-viral-on-twitter': { group: `Projects`, project: `latamap` },
	'building-latamap-website': { group: `Projects`, project: `latamap` },
	'translyvania-romania-as-a-digital-nomad': { group: `Places` },
	'bogotá-colombia-as-a-digital-nomad': { group: `Places` },
	'why-you-should-live-salt-lake-city': { group: `Places` },
	'essential-chrome-extensions': { group: `Notes` },
	'discord-meta-tags': { group: `Notes` },
	'react-native-camera-blank-screen': { group: `Notes` },
	// Still has its own page, because the Chrome extensions post links to it
	'access-paywalled-articles-free-google-chrome': { group: `Notes`, unlisted: true },
};

// macOS can store the á in a file name as two characters
const getEntry = (slug: string) => groups[slug.normalize(`NFC`)] ?? { group: `Notes` as const };

export const getGroup = (slug: string) => getEntry(slug).group;
export const getProjectSlug = (slug: string) => getEntry(slug).project ?? null;

export const isListed = (post: Blog) => !getEntry(post.slug).unlisted;

export const groupPosts = (posts: Blog[]) =>
	([`Projects`, `Places`, `Notes`] as const).map(name => ({
		name,
		posts: posts.filter(post => getGroup(post.slug) === name && isListed(post)).sort((a, b) => b.index - a.index),
	}));

// The other posts in the same group
export const getRelatedPosts = (posts: Blog[], slug: string) =>
	groupPosts(posts)
		.find(x => x.name === getGroup(slug))
		?.posts.filter(x => x.slug !== slug) ?? [];
