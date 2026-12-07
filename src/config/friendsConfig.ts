import type { FriendLink, FriendsPageConfig } from "../types/friendsConfig";

export const friendsPageConfig: FriendsPageConfig = {
	title: "友链",
	description: "友链稍后更新。",
	showCustomContent: false,
	showComment: false,
	randomizeSort: false,
};

export const friendsConfig: FriendLink[] = [];

export const getEnabledFriends = (): FriendLink[] => {
	const links = friendsConfig.filter((friend) => friend.enabled);
	return friendsPageConfig.randomizeSort
		? links.sort(() => Math.random() - 0.5)
		: links.sort((a, b) => b.weight - a.weight);
};
