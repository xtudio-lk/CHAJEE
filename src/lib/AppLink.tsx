import NextLink from "next/link";
import PlainLink from "./PlainLink";

/** Normal Next links, or plain <a> links for the file-based preview build (NEXT_PUBLIC_PLAIN_LINKS=1). */
const AppLink = (process.env.NEXT_PUBLIC_PLAIN_LINKS === "1" ? PlainLink : NextLink) as typeof NextLink;
export default AppLink;
