import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { TextLink } from "./TextLink";

const meta = {
  title: "Components/TextLink",
  component: TextLink,
  argTypes: {
    href: { control: "text" },
    children: { control: "text" },
    external: { control: "boolean" },
    disabled: { control: "boolean" },
  },
  args: {
    href: "https://www.behance.net/81eaad19",
    children: "Behance",
    external: false,
    disabled: false,
  },
} satisfies Meta<typeof TextLink>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
