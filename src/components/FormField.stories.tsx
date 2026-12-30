import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FormField } from "./FormField";

const meta = {
  title: "Components/FormField",
  component: FormField,
  argTypes: {
    label: { control: "text" },
    placeholder: { control: "text" },
    defaultValue: { control: "text" },
    error: { control: "text" },
    hint: {
      control: "text",
      description: "Підказка під полем. Видно, поки немає помилки.",
    },
    multiline: {
      control: "boolean",
      description: "Багаторядкове поле для повідомлення.",
    },
    disabled: {
      control: "boolean",
      description: "Вимкнене поле. Помилка в такому полі не показується.",
    },
    type: { control: "select", options: ["text", "email", "tel"] },
    tone: {
      control: "inline-radio",
      options: ["surface", "canvas"],
      description: "Заливка поля: `canvas` на підкладці `surface`.",
    },
  },
  args: {
    label: "Ім'я",
    placeholder: "Як до вас звертатися",
    defaultValue: "",
    error: "",
    hint: "",
    multiline: false,
    disabled: false,
    type: "text",
    tone: "surface",
  },
  render: (args) => <FormField key={String(args.defaultValue)} {...args} />,
} satisfies Meta<typeof FormField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
