import { collection, config, fields, type Config } from "@keystatic/core";

// Keystatic admin config.
// Live site (production): GitHub mode, the admin commits to the repository.
// Local dev: local mode, files are written to this project. To switch dev to GitHub mode once
// (to create the GitHub App): NEXT_PUBLIC_KEYSTATIC_GITHUB=1 npm run dev
// Cases live in content/work/<slug>/index.mdoc, their images in public/images/work/<slug>/.
// The admin UI runs in the browser, so only NODE_ENV and NEXT_PUBLIC_* are visible here.
const useGitHub =
  process.env.NODE_ENV === "production" || process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB === "1";

const storage: Config["storage"] = useGitHub
  ? { kind: "github", repo: "perekos98-dev/portfolio-system" }
  : { kind: "local" };

export default config({
  storage,
  collections: {
    work: collection({
      label: "Work",
      path: "content/work/*/",
      slugField: "title",
      entryLayout: "content",
      // The "Preview" link in the admin: shows the case on the site, drafts included.
      previewUrl: "/api/preview/start?slug={slug}",
      format: { contentField: "content" },
      columns: ["order", "draft"],
      schema: {
        title: fields.slug({
          name: {
            label: "Title",
            description:
              "The headline of the case: shown on the card and at the top of the case page.",
            validation: { isRequired: true },
          },
          slug: {
            label: "Page address (slug)",
            description:
              "Type it yourself. It becomes the end of the page link, e.g. spikup gives /work/spikup. Use only small English letters, numbers and hyphens (no spaces).",
            // The address is typed by hand, so it is not generated from the title.
            generate: () => "",
            validation: {
              length: { min: 1 },
              pattern: {
                regex: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
                message:
                  "Use only small English letters, numbers and hyphens, e.g. my-case-2025. No spaces, no capital letters, no hyphen at the start or end.",
              },
            },
          },
        }),
        role: fields.text({
          label: "Role",
          description: "What exactly you did in this project, e.g. UX/UI designer.",
          validation: { isRequired: true },
        }),
        year: fields.integer({
          label: "Year",
          description: "The year the project was made, e.g. 2025.",
          validation: { isRequired: true, min: 1990, max: 2100 },
        }),
        order: fields.integer({
          label: "Order",
          description:
            "The place of this case in the list of works: 1 is first. Every case needs its own number, do not repeat numbers.",
          validation: { isRequired: true, min: 1 },
        }),
        tags: fields.array(fields.text({ label: "Tag" }), {
          label: "Tags",
          description:
            "Short labels on the card, like the platform and the industry (Mobile, EdTech). Add each tag separately with the button below.",
          itemLabel: (props) => props.value,
        }),
        summary: fields.text({
          label: "Short description",
          description:
            "One or two sentences. Shown on the card and used as the description in search results.",
          multiline: true,
          validation: { isRequired: true },
        }),
        cover: fields.image({
          label: "Cover image",
          description: "The picture on the case card.",
          directory: "public/images/work",
          publicPath: "/images/work/",
          validation: { isRequired: true },
        }),
        coverAlt: fields.text({
          label: "Cover image description (alt)",
          description:
            "Say in one sentence what is in the picture. Screen readers read it aloud, and it appears if the picture does not load.",
          validation: { isRequired: true },
        }),
        draft: fields.checkbox({
          label: "Draft",
          description:
            "Tick it to hide this case on the site while you are still working on it. Untick it to publish.",
          defaultValue: false,
        }),
        ogImage: fields.image({
          label: "Sharing image (OG)",
          description:
            "The picture people see when the link to this case is shared in a messenger or social network.",
          directory: "public/images/work",
          publicPath: "/images/work/",
        }),
        content: fields.markdoc({
          label: "Case text",
          description:
            "The main part of the case page: the task, research, solution. Mix text and pictures.",
          options: {
            image: {
              directory: "public/images/work",
              publicPath: "/images/work/",
            },
          },
        }),
      },
    }),
  },
});
