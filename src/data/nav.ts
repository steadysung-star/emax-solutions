import type { Text } from "@/lib/i18n";

export type NavChild = {
  label: Text;
  to: string;
  external?: boolean;
};

export type NavItem = {
  id: string;
  label: Text;
  to: string;
  external?: boolean;
  children: NavChild[];
};

export const NAV: NavItem[] = [
  {
    id: "about",
    label: { ko: "회사소개", en: "About" },
    to: "/about/ceo",
    children: [
      { label: { ko: "CEO인사말", en: "CEO Greeting" }, to: "/about/ceo" },
      { label: { ko: "회사개요", en: "Overview" }, to: "/about/overview" },
      { label: { ko: "조직도", en: "Organization" }, to: "/about/organization" },
      { label: { ko: "회사연혁", en: "History" }, to: "/about/history" },
      { label: { ko: "사업장", en: "Locations" }, to: "/about/locations" },
      { label: { ko: "관계사", en: "Affiliates" }, to: "/about/affiliate" },
    ],
  },
  {
    id: "business",
    label: { ko: "사업소개", en: "Business" },
    to: "/business/biodiesel",
    children: [
      { label: { ko: "바이오디젤", en: "Biodiesel" }, to: "/business/biodiesel" },
      { label: { ko: "바이오중유", en: "Bio Heavy Oil" }, to: "/business/bio-heavy-oil" },
      { label: { ko: "베트남 사업", en: "Vietnam" }, to: "/business/vietnam" },
    ],
  },
  {
    id: "rd",
    label: { ko: "R&D", en: "R&D" },
    to: "/rd",
    children: [
      { label: { ko: "연구소 소개", en: "R&D Center" }, to: "/rd" },
      { label: { ko: "특허 및 주요성과", en: "Patents & Results" }, to: "/rd/patents" },
    ],
  },
  {
    id: "ir",
    label: { ko: "투자정보", en: "Investor" },
    to: "/ir/notices",
    children: [
      { label: { ko: "공고", en: "Notices" }, to: "/ir/notices" },
      { label: { ko: "공시정보", en: "Disclosures" }, to: "/ir/disclosure" },
    ],
  },
  {
    id: "esg",
    label: { ko: "지속가능경영", en: "Sustainability" },
    to: "/esg/environment",
    children: [
      { label: { ko: "환경경영", en: "Environment" }, to: "/esg/environment" },
      { label: { ko: "안전경영", en: "Safety" }, to: "/esg/safety" },
      { label: { ko: "윤리경영", en: "Ethics" }, to: "/esg/ethics" },
      { label: { ko: "공지사항", en: "News" }, to: "/esg/news" },
    ],
  },
];

export const SECTION_META: Record<string, { visual: Text; title: Text; bg: string }> = {
  about: { visual: { ko: "회사소개", en: "About Us" }, title: { ko: "회사소개", en: "About Us" }, bg: "bg1" },
  business: { visual: { ko: "사업소개", en: "Business" }, title: { ko: "사업소개", en: "Business" }, bg: "bg2" },
  rd: { visual: { ko: "R&D", en: "R&D" }, title: { ko: "R&D", en: "R&D" }, bg: "bg3" },
  ir: { visual: { ko: "투자정보", en: "Investor Relations" }, title: { ko: "투자정보", en: "Investor Relations" }, bg: "bg4" },
  esg: {
    visual: { ko: "지속가능경영", en: "Sustainability" },
    title: { ko: "지속가능경영", en: "Sustainability" },
    bg: "bg5",
  },
};

export function navById(id: string) {
  return NAV.find((n) => n.id === id)!;
}
