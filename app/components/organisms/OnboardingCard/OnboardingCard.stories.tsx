import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { OnboardingCard } from "./OnboardingCard";

const meta: Meta<typeof OnboardingCard> = {
  title: "Organisms/OnboardingCard",
  component: OnboardingCard,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
**Onboarding Full-Size ID-1 Student Identification Card**

Standardized credential interface for student onboarding:
- **Form factor**: ISO/IEC 7810 ID-1 standard with glassmorphic material finish (\`variant="glass"\`)
- **Orientation & Rotation**: 180° rotation with EMV/ISO 7816-2 security microchip positioned on the right
- **Antenna**: 13.56 MHz NFC / RFID resonant antenna coil tracks
- **Top**: Issuing school institution logo and badge
- **Left**: Biometric photograph framing guides with student avatar
- **Bottom**: ICAO Doc 9303 Part 5 TD1 Machine Readable Zone (MRZ)
        `,
      },
    },
    layout: "centered",
  },
  argTypes: {
    studentName: { control: "text" },
    studentId: { control: "text" },
    schoolName: { control: "text" },
    schoolLocation: { control: "text" },
    academicTrack: { control: "text" },
    avatarUrl: { control: "text" },
  },
};

export default meta;
type Story = StoryObj<typeof OnboardingCard>;

export const DefaultOnboardingCard: Story = {
  args: {
    studentName: "Elena Rostova",
    studentId: "STD-2026-8560",
    schoolName: "APTISPACE INSTITUTE OF TECHNOLOGY",
    schoolLocation: "PARIS CAMPUS • ACADÉMIE DE PARIS",
    academicTrack: "Edge Architect Track",
  },
  render: (args) => (
    <div className="w-[620px] p-6 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-950 rounded-3xl flex items-center justify-center">
      <OnboardingCard {...args} />
    </div>
  ),
};

export const WithCustomAvatarPhoto: Story = {
  args: {
    studentName: "Alexandre Martin",
    studentId: "STD-2026-9421",
    schoolName: "APTISPACE INSTITUTE OF TECHNOLOGY",
    schoolLocation: "PARIS CAMPUS • ACADÉMIE DE PARIS",
    academicTrack: "Cloudflare Workers & Distributed Systems",
    avatarUrl:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop",
  },
  render: (args) => (
    <div className="w-[620px] p-6 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-950 rounded-3xl flex items-center justify-center">
      <OnboardingCard {...args} />
    </div>
  ),
};

export const AdminSessionPersona: Story = {
  args: {
    studentName: "Aptitek (Administrator)",
    studentId: "ADM-001-CORE",
    schoolName: "APTISPACE INSTITUTE OF TECHNOLOGY",
    schoolLocation: "GLOBAL EDGE NETWORK",
    academicTrack: "Platform & Security Operations",
  },
  render: (args) => (
    <div className="w-[620px] p-6 bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950 rounded-3xl flex items-center justify-center">
      <OnboardingCard {...args} />
    </div>
  ),
};
