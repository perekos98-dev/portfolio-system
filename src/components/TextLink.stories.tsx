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
    inverse: { control: "boolean" },
  },
  args: {
    href: "https://www.behance.net/81eaad19",
    children: "Behance",
    external: false,
    disabled: false,
    inverse: false,
  },
} satisfies Meta<typeof TextLink>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Inverse: Story = {
  args: { inverse: true },
  decorators: [
    (Story) => (
      <div className="bg-accent p-6">
        <Story />
      </div>
    ),
  ],
};
