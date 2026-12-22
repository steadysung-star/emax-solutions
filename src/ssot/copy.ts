import type { Text } from "@/lib/i18n";

/** Stable page copy. JSX renders these ids — it does not own the sentences. */
export type PageBlock = {
  id: string;
  page: "about.ceo" | "esg.environment" | "esg.ethics" | "esg.safety";
  kind: "title" | "lead" | "paragraph" | "item" | "file";
  text: Text;
  children?: Text[];
};

export const PAGE_BLOCKS: PageBlock[] = [
  {
    id: "ceo-left",
    page: "about.ceo",
    kind: "paragraph",
    text: {
      ko: "환경(Environment), 에너지(Energy), 경제성(Economic Efficiency)을 최대화(Max)할 수 있는 솔루션(Solutions)을 제공하는 친환경 신재생에너지 전문기업입니다.",
      en: "A renewable-energy company producing and selling biodiesel and bio heavy oil, with its own R&D organization.",
    },
  },
  {
    id: "ceo-p1",
    page: "about.ceo",
    kind: "paragraph",
    text: {
      ko: "이맥솔루션(EMAX Solutions)은 환경(Environment), 에너지(Energy), 경제성(Economic Efficiency)을 최대화(Max) 시킬 수 있는 솔루션(Solutions) 제공을 목표로 설립되었습니다.",
      en: "EMAX Solutions was founded to provide solutions that maximize environment, energy, and economic efficiency.",
    },
  },
  {
    id: "ceo-p2",
    page: "about.ceo",
    kind: "paragraph",
    text: {
      ko: "사업 초기 인천 계산동의 사무실에서 인천정유의 제조설비와 창고를 임차하여 석유 첨가제 사업을 시작한 이후 많은 도전과 어려움을 겪었지만, 현재는 바이오디젤과 바이오중유를 중심으로 한 신재생에너지사업과 베트남 사업 등을 영위하며 매출 2천억 원 규모의 중견기업으로 성장하였습니다.",
      en: "Starting from an office in Gyesan-dong, Incheon, we leased production facilities and warehouses from Incheon Refinery and began a petroleum-additive business. After many challenges we have grown into a mid-sized company of about KRW 200 billion in sales, centered on biodiesel and bio heavy oil, together with our Vietnam operations.",
    },
  },
  {
    id: "ceo-p3",
    page: "about.ceo",
    kind: "paragraph",
    text: {
      ko: "우리 이맥솔루션은 이러한 성장에 만족하지 않고 친환경 및 신재생에너지 분야에서 선도 기업으로 성장하기 위해 기술연구 분야에 지속적으로 투자와 노력을 기울이고 있으며 50년, 100년의 새로운 역사를 만들기 위해 모든 임직원들이 최선을 다하고 있습니다.",
      en: "We are not satisfied with this growth. We continue to invest in research so that we can lead in environmental and renewable-energy fields, and every employee is committed to writing the next 50 and 100 years of our history.",
    },
  },
  {
    id: "ceo-p4",
    page: "about.ceo",
    kind: "paragraph",
    text: {
      ko: "앞으로도 고객사 및 모든 이해관계자분들의 아낌없는 성원과 격려를 부탁드립니다.",
      en: "We ask for the continued support and encouragement of our customers and all stakeholders.",
    },
  },
  {
    id: "env-title",
    page: "esg.environment",
    kind: "title",
    text: { ko: "환경 경영방침", en: "Environmental policy" },
  },
  {
    id: "env-lead",
    page: "esg.environment",
    kind: "lead",
    text: {
      ko: "(주)이맥솔루션은 저탄소 녹색성장을 경영원칙으로 하여 사회적 책임을 이행하고, 환경 보전을 위한 친환경 활동을 경영전략의 핵심요소로 인식하여, 이를 기반으로 지속가능한 발전을 이루는 신뢰받는 기업이 되기 위하여 아래와 같이 환경경영방침을 선언한다.",
      en: "EMAX Solutions treats low-carbon growth as a management principle and declares the following environmental policy.",
    },
  },
  {
    id: "env-01",
    page: "esg.environment",
    kind: "item",
    text: {
      ko: "(주)이맥솔루션의 전 임·직원은 모든 업무에 있어 환경보전을 위해 친환경적인 활동을 최우선적으로 고려한다.",
      en: "Every employee puts environmentally sound practice first in their work.",
    },
  },
  {
    id: "env-02",
    page: "esg.environment",
    kind: "item",
    text: {
      ko: "환경 관련 국내외 법규와 기준을 성실히 준수하며, 국가 및 기관 등의 친환경 정책에 협력해 기업의 사회적 책임을 다한다.",
      en: "We comply with environmental laws and cooperate with public green policy.",
    },
  },
  {
    id: "env-03",
    page: "esg.environment",
    kind: "item",
    text: {
      ko: "사업장에서 발생하는 환경영향을 지속적으로 발굴하고 개선하며, 환경오염 방지를 위하여 아래와 같이 실천한다.",
      en: "We keep finding and reducing site impacts, and we practice the following.",
    },
    children: [
      {
        ko: "자원과 에너지 소모를 효율적으로 관리하여 탄소 배출을 최소화한다.",
        en: "Manage resources and energy so carbon emissions stay low.",
      },
      { ko: "폐기물 발생량 및 배출량을 감축하고 자원 재활용을 늘린다.", en: "Cut waste and increase recycling." },
      { ko: "친환경 제품의 사용을 늘리고, 오염물질 발생을 최소화한다.", en: "Use greener inputs and limit pollutants." },
    ],
  },
  {
    id: "env-04",
    page: "esg.environment",
    kind: "item",
    text: {
      ko: "전 임·직원은 본 방침을 준수하여, 사회적 책임과 환경보존에 이바지하는 신뢰받는 기업이 되도록 노력한다. 아울러, 산업 및 당사 사업과 관련된 주요한 환경 정보에 대한 교육 기회를 이해관계자 및 임·직원에게 제공하여, 이들의 환경경영 의식을 강화하고 적극적인 참여를 독려한다.",
      en: "We follow this policy and train employees and stakeholders so they can take part.",
    },
  },
  {
    id: "eth-title",
    page: "esg.ethics",
    kind: "title",
    text: { ko: "윤리경영 방침", en: "Ethics policy" },
  },
  {
    id: "eth-lead",
    page: "esg.ethics",
    kind: "lead",
    text: {
      ko: "우리는 임직원 개개인의 윤리성이 기업 경쟁력의 근간임을 깊이 인식하고, 고객 및 협력회사, 더 나아가 국민 모두에게 신뢰받는 기업이 될 수 있도록, 윤리경영에 적극 동참할 것을 아래와 같이 약속합니다.",
      en: "Personal integrity is the base of competitiveness. We commit to the following.",
    },
  },
  ...[
    "법령과 사내 규정을 준수함과 동시에, 공정, 투명, 자유롭게 경쟁하고 성실하게 기업활동을 수행한다.",
    "고객의 의견을 항상 존중하고 고객의 입장에서 제품과 서비스를 제공함으로써 고객에게 도움이 되는 가치를 창출하여 고객으로부터 신뢰를 받는다.",
    "회사의 재산 및 자산을 본인의 사적인 목적을 위해서 사용하지 아니하며, 본인과 회사의 이해가 상충되는 업무 수행 시 회사 이익을 우선한다.",
    "협력사 등 이해관계자로부터의 금품, 향응, 개인적 편의를 제공하거나 수수하지 않는다.",
    "투명하고 공정한 거래를 통하여 협력회사와 상호 신뢰에 입각한 협력관계를 유지하며 상호발전을 추구한다.",
    "임직원 개개인을 존중하며 능력과 업적에 따라 공정하게 대우하고, 임직원의 창의성이 충분히 발휘되도록 노력한다.",
    "임직원의 인권을 침해하는 직장 내 괴롭힘, 성희롱, 부당한 지시, 강제노동, 아동노동 등 건전한 기업문화를 저해하는 행위를 금지한다.",
  ].map((ko, i): PageBlock => ({
    id: `eth-${i + 1}`,
    page: "esg.ethics",
    kind: "item",
    text: { ko, en: ko },
  })),
  {
    id: "hr-title",
    page: "esg.ethics",
    kind: "title",
    text: { ko: "인권헌장", en: "Human rights charter" },
  },
  {
    id: "hr-lead",
    page: "esg.ethics",
    kind: "lead",
    text: {
      ko: "(주)이맥솔루션은 모든 경영활동에서 인간의 존엄과 가치를 중시하는 인권경영을 적극 실천하여 사회적 책임을 다하고, 내·외부 고객과 더불어 지속 가능한 발전을 추구한다. 이를 위하여 우리는 내·외부 고객에 대한 인권 존중의 책무를 다하기 위한 가치판단의 기준으로서 다음과 같이 인권경영 선언문을 선포한다.",
      en: "We practice human-rights management in every business activity and declare the following.",
    },
  },
  ...[
    "우리는 인권에 대한 UN 등 국제기준 및 규범을 존중하고 지지하며, 인권침해를 사전에 예방하고, 모든 이해관계자의 보호 및 구제를 위해 노력한다.",
    "우리는 종교, 성별, 인종, 학력, 지역, 장애 등을 이유로 차별하지 않으며, 상호 존중과 배려의 윤리적인 근무환경을 제공한다.",
    "우리는 어떠한 형태의 부당한 노동도 허용하지 않으며, 안전하고 건강한 근무여건을 조성하여 산업안전, 환경보호 및 보건위생을 증진한다.",
    "우리는 결사 및 단체교섭의 자유를 보장하고, 노사 간 신뢰 기반의 공동 번영을 지향하며, 상생의 발전을 추구한다.",
    "우리는 모든 형태의 부패에 반대하고 상생발전을 위해 협력사를 공정하게 대우하며, 지역사회 주민의 인권이 침해되지 않도록 한다.",
    "우리는 업무상 수집한 개인정보를 보호하고, 고객의 정보접근권을 보장하며, 고객에게 품질 좋은 서비스를 제공하기 위해 노력한다.",
  ].map((ko, i): PageBlock => ({
    id: `hr-${i + 1}`,
    page: "esg.ethics",
    kind: "item",
    text: { ko, en: ko },
  })),
  {
    id: "safety-title",
    page: "esg.safety",
    kind: "title",
    text: { ko: "안전보건 관리조직", en: "Safety organization" },
  },
  {
    id: "safety-rule",
    page: "esg.safety",
    kind: "file",
    text: { ko: "안전보건관리 규정.pdf", en: "Safety and health rules.pdf" },
  },
];

export function blocks(page: PageBlock["page"], kind?: PageBlock["kind"]) {
  return PAGE_BLOCKS.filter((b) => b.page === page && (kind ? b.kind === kind : true));
}
