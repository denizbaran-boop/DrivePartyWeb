/** @type {import('next').NextConfig} */
const nextConfig = {
  // Title, link preview and "noindex" stay in <head> for every client. Next 15
  // otherwise sends them after the page body on /live/<token>, except to the
  // crawlers it knows.
  htmlLimitedBots: /.*/,
};
export default nextConfig;
