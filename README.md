# Chela Quintana Golf School Foundation

Static migration of the Weebly archive, ready to store in GitHub.

## Preview locally
Extract the ZIP, open the resulting folder, and open `index.html` in a web browser. Keep the assets folder and all HTML, CSS and JavaScript files together.

## GitHub and hosting
1. Create a new GitHub repository named `fundacionchelaquintana`. Do not upload the original Weebly archive to a public repository.
2. Upload the contents of this ZIP (not the ZIP itself). Keep `index.html` at the repository root. If using the website uploader, use a desktop browser so the assets directory can be dragged in with its contents; GitHub Desktop is another option.
3. The website is static and has no build dependencies. Because this website also promotes golf instruction, use a commercial-friendly static host such as Cloudflare Pages connected to GitHub. The GitHub repository stores the website and Cloudflare hosts it.
4. In Cloudflare Workers & Pages, create a Pages project and import the GitHub repository. Use no framework preset, build command `exit 0`, and the repository root as the output directory. Test the temporary deployment URL first.
5. After checking the site, add the custom domain through the host's domain configuration. Follow the provider's records exactly; do not change DNS until the temporary site works. Preserve email-related DNS records. The existing domain stays registered at Network Solutions unless you separately decide to transfer it.
6. Once the new domain is live, verify the site and email contact link and then cancel Weebly. Keep the original ZIP privately as your complete backup.

## Migration notes
- The original archive contained 46 HTML pages, including hidden pages and individual recruiting profiles. This public package includes 16 substantive non-profile pages plus a 404 page. All individual recruiting profiles and profile-only assets were kept out at the owner's request. The original ZIP retains those private files.
- The archive did not contain the image named scholarships-weebly2026.jpg. The scholarship text, college-association images and links were retained.
- The contact form previously depended on Weebly's server; it has been replaced with an email link to Chelaqlpgagolf@gmail.com.
- The main site's five gallery videos were converted to native HTML video playback; the largest video was compressed for compatibility with static hosting and web-based GitHub uploads. The other video files are unchanged.
- The original photo slide show was converted into a clickable gallery. The new colors, typography and responsive layout are migration design decisions.
- Internal file paths were checked. External links remain as provided; their current destinations have not all been verified. Browser rendering and playback should be reviewed on the temporary deployment before leaving Weebly.

Official hosting guides:
- https://developers.cloudflare.com/pages/framework-guides/deploy-anything/
- https://developers.cloudflare.com/pages/get-started/git-integration/
