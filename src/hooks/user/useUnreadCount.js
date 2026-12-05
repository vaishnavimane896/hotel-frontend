import useUserFeed from "./useUserFeed";

/** Number of notifications that aren't read or deleted — drives the sidebar badge and the bell dot. */
export default function useUnreadCount() {
  return useUserFeed().unread;
}
