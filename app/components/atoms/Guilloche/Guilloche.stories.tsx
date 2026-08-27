import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { styled } from "styled-system/jsx";
import { Guilloche, type GuillocheProps } from "./Guilloche";
import { Card } from "~/components/atoms/Card/Card";

const StyledGuillocheContainer = styled("div", {
  base: {
    p: "8",
    bg: "bg.surface",
    borderRadius: "2xl",
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: "border.default",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
});

const StyledCardBox = styled("div", {
  base: {
    width: "380px",
    height: "240px",
    position: "relative",
    overflow: "hidden",
  },
});

const StyledComparisonGrid = styled("div", {
  base: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: "4",
    p: "4",
  },
});

const StyledItemColumn = styled("div", {
  base: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "1.5",
  },
});

const StyledMiniCard = styled("div", {
  base: {
    width: "180px",
    height: "110px",
    position: "relative",
    overflow: "hidden",
  },
});

const StyledCaption = styled("span", {
  base: {
    fontSize: "3xs",
    fontFamily: "var(--font-mono)",
    fontWeight: "bold",
    letterSpacing: "wider",
    textTransform: "uppercase",
    color: "fg.muted",
  },
});

const meta: Meta<typeof Guilloche> = {
  title: "Atoms/Guilloche",
  component: Guilloche,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
**Guilloche Atom Component**

Anti-counterfeit mathematical engraving pattern overlay for security credentials:
- **Variants**: \`blue-gold\`, \`emerald\`, \`violet\`, \`slate\`
- Generates parametric spirographs, rosette geometries, and harmonic wave curves via SVG
- Acts as a security substrate overlay layer
        `,
      },
    },
    layout: "centered",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["blue-gold", "emerald", "violet", "slate"],
    },
    opacityClassName: {
      control: "text",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Guilloche>;

export const BlueGold: Story = {
  args: {
    variant: "blue-gold",
  },
  render: (args: GuillocheProps) => (
    <StyledGuillocheContainer>
      <StyledCardBox>
        <Card
          material="paper"
          ratio="id-1"
          rounded="xl"
          style={{ width: "100%", height: "100%", position: "relative" }}
        >
          <Guilloche {...args} />
        </Card>
      </StyledCardBox>
    </StyledGuillocheContainer>
  ),
};

export const Emerald: Story = {
  args: {
    variant: "emerald",
  },
  render: (args: GuillocheProps) => (
    <StyledGuillocheContainer>
      <StyledCardBox>
        <Card
          material="paper"
          ratio="id-1"
          rounded="xl"
          style={{ width: "100%", height: "100%", position: "relative" }}
        >
          <Guilloche {...args} />
        </Card>
      </StyledCardBox>
    </StyledGuillocheContainer>
  ),
};

export const Violet: Story = {
  args: {
    variant: "violet",
  },
  render: (args: GuillocheProps) => (
    <StyledGuillocheContainer>
      <StyledCardBox>
        <Card
          material="paper"
          ratio="id-1"
          rounded="xl"
          style={{ width: "100%", height: "100%", position: "relative" }}
        >
          <Guilloche {...args} />
        </Card>
      </StyledCardBox>
    </StyledGuillocheContainer>
  ),
};

export const Slate: Story = {
  args: {
    variant: "slate",
  },
  render: (args: GuillocheProps) => (
    <StyledGuillocheContainer>
      <StyledCardBox>
        <Card
          material="paper"
          ratio="id-1"
          rounded="xl"
          style={{ width: "100%", height: "100%", position: "relative" }}
        >
          <Guilloche {...args} />
        </Card>
      </StyledCardBox>
    </StyledGuillocheContainer>
  ),
};

export const AllVariants: Story = {
  name: "Variant Comparison",
  render: () => (
    <StyledComparisonGrid>
      {(["blue-gold", "emerald", "violet", "slate"] as const).map((v) => (
        <StyledItemColumn key={v}>
          <StyledMiniCard>
            <Card
              material="paper"
              ratio="none"
              rounded="lg"
              style={{ width: "100%", height: "100%", position: "relative" }}
            >
              <Guilloche variant={v} />
            </Card>
          </StyledMiniCard>
          <StyledCaption>{v}</StyledCaption>
        </StyledItemColumn>
      ))}
    </StyledComparisonGrid>
  ),
};
