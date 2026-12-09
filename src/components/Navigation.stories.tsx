import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, userEvent, within } from "storybook/test";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Navigation } from "./Navigation";

const items = [
  { label: "Skills", href: "/#skills" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const languages = [
  { code: "en", label: "EN" },
  { code: "uk", label: "UA" },
  { code: "es", label: "ES" },
];

const footer = (
  <>
    <LanguageSwitcher languages={languages} defaultValue="en" />
    <a
      href="mailto:perekos98@gmail.com"
      className="py-3 text-caption text-ink-muted underline underline-offset-4"
    >
      perekos98@gmail.com
    </a>
  </>
);

const meta = {
  title: "Components/Navigation",
  component: Navigation,
  // Відкрите меню позиціонується від найближчого батька з position: relative.
  decorators: [
    (Story) => (
      <div className="relative">
        <Story />
      </div>
    ),
  ],
  parameters: {
    // usePathname працює через App Router; поточну сторінку задає navigation.pathname.
    nextjs: { appDirectory: true, navigation: { pathname: "/about" } },
    // У docs меню показується в рамці з висотою, щоб відкрите меню не обрізалось.
    docs: { story: { inline: false, iframeHeight: 560 } },
  },
  argTypes: {
    items: { control: false },
    footer: { control: false },
    label: { control: "text" },
    menuLabel: { control: "text" },
    closeLabel: { control: "text" },
  },
  args: {
    items,
    footer,
    label: "Main",
    menuLabel: "Menu",
    closeLabel: "Close",
  },
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

const openMenu: Story["play"] = async ({ canvasElement }) => {
  const canvas = within(canvasElement);
  await userEvent.click(canvas.getByRole("button", { name: "Menu" }));
  await expect(canvas.getByRole("button", { name: "Close" })).toHaveAttribute(
    "aria-expanded",
    "true",
  );
};

/** Сторінка About: активний пункт About. Вузький екран: меню закрите. */
export const Playground: Story = {};

/** Головна: жоден пункт не виділений. */
export const Home: Story = {
  parameters: { nextjs: { appDirectory: true, navigation: { pathname: "/" } } },
};

/** Сторінка Contact: активний пункт Contact. */
export const Contact: Story = {
  parameters: {
    nextjs: { appDirectory: true, navigation: { pathname: "/contact" } },
  },
};

/** Вузький екран, меню закрите: лише кнопка. Дивись у режимі Viewport «mobile». */
export const MenuClosed: Story = {
  parameters: { viewport: { defaultViewport: "mobile1" } },
};

/** Вузький екран, меню відкрите (кнопка натиснута). */
export const MenuOpen: Story = {
  parameters: { viewport: { defaultViewport: "mobile1" } },
  play: openMenu,
};
