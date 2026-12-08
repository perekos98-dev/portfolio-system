import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "./Button";

const meta = {
  title: "Components/Button",
  component: Button,
  argTypes: {
    variant: { control: "select", options: ["primary", "secondary", "soft", "outline"] },
    size: { control: "select", options: ["md", "lg"] },
    disabled: { control: "boolean" },
    loading: { control: "boolean" },
    disabledReason: { control: "text" },
    href: { control: "text" },
  },
  args: {
    children: "Написати мені",
    variant: "primary",
    size: "md",
    disabled: false,
    loading: false,
    disabledReason: "Заповніть форму, щоб надіслати повідомлення.",
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
