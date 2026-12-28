import type {
  AppPageView,
  DesignProductCategoryId,
  FlowCompanyKey,
  PortfolioCategory,
  SocialPlatformId,
  TreeNodeCategory,
} from '../data/flowData';
import type { AssistantId } from '../data/assistantFacts';

export interface LocalizedMediaMeta {
  alt: string;
  caption: string;
}

export interface LocalizedRouteMeta {
  title: string;
  description: string;
  ogImageAlt: string;
}

export interface LocalizedServiceCard {
  index: string;
  title: string;
  summary: string;
  keyword: string;
  targetNodeId: string;
}

export interface LocalizedTreeNode {
  id: string;
  title: string;
  subtitle: string;
  categoryLabel: string;
  description: string;
  highlights: string[];
  keywords: string[];
  ctaLabel: string;
  whatsappMessage: string;
}

export interface LocalizedPortfolioItem {
  id: string;
  name: string;
  categoryLabel: string;
  logoAlt?: string;
}

export interface LocalizedProductCategory {
  id: DesignProductCategoryId;
  label: string;
  summary: string;
  items: {
    id: string;
    title: string;
    style: string;
    description: string;
  }[];
}

export interface LocalizedLegalDoc {
  title: string;
  subtitle: string;
  lastUpdated: string;
  intro: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
}

export interface LocalizedAssistantCopy {
  title: string;
  subtitle: string;
  greeting: string;
  disclaimer: string;
  placeholder: string;
  whatsappCtaLabel: string;
  whatsappIntro: string;
  whatsappDefaultMsg: string;
  companyName: string;
  suggestedQuestions: string[];
}

export interface SiteDictionary {
  meta: {
    siteName: string;
    city: string;
    country: string;
    skipToContent: string;
    langSwitcherLabel: string;
    langMenuHeading: string;
  };
  routes: Record<AppPageView, LocalizedRouteMeta>;
  header: {
    brandGateway: string;
    brandTech: string;
    brandDesign: string;
    navAriaLabel: string;
    mobileMenuAriaLabel: string;
    openMenuAria: string;
    closeMenuAria: string;
    gatewayPortalLink: string;
    sisterToDesign: string;
    sisterToTech: string;
    techNav: {
      services: string;
      workflow: string;
      portfolio: string;
      sectors: string;
      assistant: string;
    };
    designNav: {
      products: string;
      services: string;
      tree: string;
      insights: string;
      assistant: string;
    };
    gatewayNav: {
      tech: string;
      design: string;
      privacy: string;
    };
    techCta: string;
    techCtaWhatsapp: string;
    designCta: string;
    designCtaWhatsapp: string;
    gatewayCtaWhatsapp: string;
  };
  gateway: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    techSlogan: string;
    techDesc: string;
    techMeta: string;
    techEnter: string;
    designSlogan: string;
    designDesc: string;
    designMeta: string;
    designEnter: string;
  };
  contact: {
    locationLine: string;
    emergencyNote: string;
    floatingCtaLabel: string;
    floatingCtaAria: string;
    floatingCtaWhatsapp: string;
    floatingDesignCtaLabel: string;
    floatingDesignCtaAria: string;
    floatingDesignCtaWhatsapp: string;
    defaultWhatsappMessage: string;
  };
  media: Record<
    | 'heroFacade'
    | 'techEngineer'
    | 'designInterior'
    | 'landscapeHardscape'
    | 'officeHq'
    | 'hospitalityLounge'
    | 'commercialPlaza'
    | 'rarePartsLab'
    | 'villaFacade'
    | 'renderKitchen'
    | 'renderPool'
    | 'renderGarden'
    | 'renderFountain'
    | 'renderHardscape',
    LocalizedMediaMeta
  >;
  techPage: {
    heroEyebrow: string;
    heroSlogan: string;
    heroDesc: string;
    heroPrimaryCta: string;
    heroSecondaryCta: string;
    servicesEyebrow: string;
    servicesHeading: string;
    servicesNote: string;
    serviceWhatsappCta: string;
    serviceWhatsappTemplate: string;
    services: LocalizedServiceCard[];
    workflowEyebrow: string;
    workflowHeading: string;
    workflowSteps: { index: string; title: string; summary: string }[];
    ctaEyebrow: string;
    ctaHeading: string;
    ctaBody: string;
    ctaButtonPrefix: string;
  };
  designPage: {
    heroEyebrow: string;
    heroSlogan: string;
    heroDesc: string;
    heroPrimaryCta: string;
    heroSecondaryCta: string;
    servicesEyebrow: string;
    servicesHeading: string;
    servicesConsultCta: string;
    servicesJumpTree: string;
    services: LocalizedServiceCard[];
    whatsappText: string;
  };
  products: {
    eyebrow: string;
    heading: string;
    disclosureNote: string;
    disclosureBadge: string;
    tablistAria: string;
    enlargeAria: string;
    closeAria: string;
    prevAria: string;
    nextAria: string;
    whatsappCta: string;
    whatsappTemplate: string;
    categories: LocalizedProductCategory[];
  };
  previousWork: {
    eyebrow: string;
    title: string;
    subtitle: string;
    marqueeHint: string;
    filterAria: string;
    countLabel: string;
    openWebsiteAria: string;
    tabs: { id: 'all' | PortfolioCategory; label: string }[];
    items: LocalizedPortfolioItem[];
  };
  sectors: {
    eyebrow: string;
    heading: string;
    summaryLine: string;
    techLabel: string;
    designLabel: string;
    items: {
      id: string;
      title: string;
      summary: string;
      techFocus: string;
      designFocus: string;
    }[];
  };
  tree: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    resetAria: string;
    resetLabel: string;
    searchPlaceholder: string;
    searchAria: string;
    clearSearchAria: string;
    filterAria: string;
    viewToggleAria: string;
    viewMap: string;
    viewTree: string;
    breadcrumbAria: string;
    youAreAt: string;
    matchesLabel: string;
    allNodesSr: string;
    noMatchTitle: string;
    noMatchHint: string;
    showAllBtn: string;
    rootLabel: string;
    rootSlogan: string;
    techShort: string;
    designShort: string;
    techBranchTitle: string;
    techBranchSub: string;
    designBranchTitle: string;
    designBranchSub: string;
    collapseAria: string;
    expandAria: string;
    asideAria: string;
    keywordsLabel: string;
    connectedBranches: string;
    companyLabels: Record<FlowCompanyKey, string>;
    filters: { id: 'all' | TreeNodeCategory; label: string }[];
    nodes: LocalizedTreeNode[];
  };
  showcase: {
    eyebrow: string;
    heading: string;
    note: string;
    viewInTree: string;
    models: {
      id: string;
      title: string;
      company: string;
      label: string;
      description: string;
      capabilities: string[];
    }[];
  };
  seoPlan: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    keywordsLabel: string;
    keywords: string[];
    items: {
      keyword: string;
      owner: string;
      intent: string;
      contentAngle: string;
      targetSection: string;
    }[];
  };
  sustainability: {
    eyebrow: string;
    title: string;
    subtitle: string;
    outcomeLabel: string;
    pillars: {
      index: string;
      title: string;
      owner: string;
      description: string;
      outcome: string;
    }[];
  };
  faq: {
    eyebrow: string;
    heading: string;
    scopeLabel: string;
    items: {
      id: string;
      question: string;
      answer: string;
      relatedCompany: string;
    }[];
  };
  closingCta: {
    eyebrow: string;
    heading: string;
    body: string;
    whatsappPrefix: string;
    backToTree: string;
  };
  assistant: {
    common: {
      badgePrefix: string;
      newChat: string;
      suggestedLabel: string;
      send: string;
      loading: string;
      sourceGemini: string;
      sourceFaq: string;
      turnLimitNote: string;
      offlineNote: string;
      fallbackErrorNote: string;
      logAriaPrefix: string;
    };
    configs: Record<AssistantId, LocalizedAssistantCopy>;
  };
  footer: {
    brandGateway: string;
    brandTech: string;
    brandDesign: string;
    sloganGateway: string;
    sloganTech: string;
    sloganDesign: string;
    brandBlurb: string;
    quickNavHeading: string;
    contactHeading: string;
    socialHeading: string;
    shareHeading: string;
    comingSoon: string;
    techSiteLink: string;
    designSiteLink: string;
    gatewayLink: string;
    sisterToDesign: string;
    sisterToTech: string;
    whatsappPrefix: string;
    whatsappTechMsg: string;
    whatsappDesignMsg: string;
    legalNavAria: string;
    privacyLink: string;
    disclaimerLink: string;
    copyright: string;
    disclaimerShort: string;
    socialPlatformNames: Record<SocialPlatformId, string>;
    socialAriaFollow: string;
    socialAriaComingSoon: string;
    socialAriaWhatsapp: string;
  };
  share: {
    shareBtn: string;
    shareAria: string;
    copyBtn: string;
    copiedBtn: string;
    copyAria: string;
    copiedStatus: string;
    shareOpenedStatus: string;
    shareText: string;
    whatsappAria: string;
    xAria: string;
    linkedinAria: string;
  };
  legal: {
    backHome: string;
    switchPrefix: string;
    lastUpdatedLabel: string;
    questionHeadingPrefix: string;
    contactLinePrefix: string;
    whatsappCta: string;
    whatsappTemplate: string;
    privacy: LocalizedLegalDoc;
    disclaimer: LocalizedLegalDoc;
  };
}
