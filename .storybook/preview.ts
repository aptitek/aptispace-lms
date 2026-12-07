import type { Preview } from "@storybook/react-vite";
import "../styles/tokens.css";
import "../styles/tokens.responsive.css";
import "../styles/app.css";

const preview: Preview = {
  parameters: {
    a11y: {
      test: "error",
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
