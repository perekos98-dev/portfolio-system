import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { LabelList } from "./LabelList";

const meta = {
  title: "Components/LabelList",
  component: LabelList,
  argTypes: {
    items: { control: "object" },
    label: { control: "text" },
    inverse: { control: "boolean" },
  },
  args: {
    items: ["WEBSITES", "WEB SERVICES", "MOBILE APPS"],
    label: "What I design",
    inverse: false,
  },
} satisfies Meta<typeof LabelList>;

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
