import { useMemo, useState } from 'react';
import {
  ChevronDown,
  ChevronLeft,
  GitBranch,
  Layers,
  MessageCircle,
  Network,
  RotateCcw,
  Search,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';
import {
  TREE_NODES,
  TreeNodeCategory,
  TreeNodeData,
  buildWhatsAppUrl,
} from '../data/flowData';
import { useI18n } from '../i18n/LanguageContext';
import { Reveal } from './Reveal';
import { SafeMedia } from './SafeMedia';

interface GrowthTreeSectionProps {
  selectedNodeId: string;
  onSelectNode: (id: string) => void;
  expandedIds: string[];
  onToggleExpand: (id: string) => void;
  onReset: () => void;
}

function buildBreadcrumb(nodeId: string, nodeMap: Map<string, TreeNodeData>): TreeNodeData[] {
  const path: TreeNodeData[] = [];
  let current = nodeMap.get(nodeId);
  let guard = 0;
  while (current && guard < 10) {
    path.unshift(current);
    current = current.parentId ? nodeMap.get(current.parentId) : undefined;
    guard += 1;
  }
  return path;
}

function getCompanyTone(company: TreeNodeData['company']) {
  if (company === 'tech') {
    return {
      activeBg:
        'bg-[#0E7C7B] text-[#FFF1DC] border-[#0E7C7B] ring-4 ring-[#0E7C7B]/18 shadow-lg shadow-[#0E7C7B]/25',
      subtleBg:
        'bg-[#FFF3E2] text-[#22102B] border-[#E3CCB5] hover:border-[#0E7C7B]/70 hover:shadow-md',
    };
  }
  if (company === 'design') {
    return {
      activeBg:
        'bg-[#B64324] text-[#FFF1DC] border-[#C7512F] ring-4 ring-[#C7512F]/20 shadow-lg shadow-[#C7512F]/25',
      subtleBg:
        'bg-[#FFF3E2] text-[#22102B] border-[#E3CCB5] hover:border-[#C7512F]/70 hover:shadow-md',
    };
  }
  return {
    activeBg:
      'bg-[#22102B] text-[#FFF1DC] border-[#22102B] ring-4 ring-[#E9A13B]/35 shadow-lg',
    subtleBg: 'bg-[#22102B] text-[#FFF1DC] hover:bg-[#341A42]',
  };
}

/**
 * شجرة النمو التفاعلية مترجمة للغات السبع مع دعم كامل للاتجاهين RTL/LTR.
 */
export function GrowthTreeSection({
  selectedNodeId,
  onSelectNode,
  expandedIds,
  onToggleExpand,
  onReset,
}: GrowthTreeSectionProps) {
  const { dict, dir } = useI18n();
  const [viewMode, setViewMode] = useState<'map' | 'tree'>('map');
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | TreeNodeCategory>('all');

  const t = dict?.tree;

  const localizedNodes: TreeNodeData[] = useMemo(() => {
    if (!t) return TREE_NODES;
    return TREE_NODES.map((base) => {
      const loc = t.nodes.find((n) => n.id === base.id);
      return loc
        ? {
            ...base,
            title: loc.title,
            subtitle: loc.subtitle,
            categoryLabel: loc.categoryLabel,
            description: loc.description,
            highlights: loc.highlights,
            keywords: loc.keywords,
            ctaLabel: loc.ctaLabel,
            whatsappMessage: loc.whatsappMessage,
          }
        : base;
    });
  }, [t]);

  const nodeMap = useMemo(
    () => new Map(localizedNodes.map((node) => [node.id, node])),
    [localizedNodes]
  );

  const selectedNode = nodeMap.get(selectedNodeId) ?? localizedNodes[0];
  const breadcrumb = useMemo(
    () => buildBreadcrumb(selectedNode.id, nodeMap),
    [selectedNode.id, nodeMap]
  );

  const activePathIds = useMemo(
    () => new Set(breadcrumb.map((node) => node.id)),
    [breadcrumb]
  );

  const childMap = useMemo(() => {
    const map = new Map<string, TreeNodeData[]>();
    for (const node of localizedNodes) {
      if (node.parentId) {
        const list = map.get(node.parentId) ?? [];
        list.push(node);
        map.set(node.parentId, list);
      }
    }
    return map;
  }, [localizedNodes]);

  const matchedIds = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const isFiltering = q.length > 0 || categoryFilter !== 'all';
    if (!isFiltering) return null;

    const ids = new Set<string>();
    for (const node of localizedNodes) {
      const catMatch = categoryFilter === 'all' || node.category === categoryFilter;
      const textBlob = [
        node.title,
        node.subtitle,
        node.description,
        node.categoryLabel,
        ...node.keywords,
        ...node.highlights,
      ]
        .join(' ')
        .toLowerCase();
      const queryMatch = !q || textBlob.includes(q);
      if (catMatch && queryMatch) ids.add(node.id);
    }
    return ids;
  }, [searchQuery, categoryFilter, localizedNodes]);

  const techChildren = childMap.get('flow-tech') ?? [];
  const designChildren = childMap.get('flow-design') ?? [];

  const svgCanvas = useMemo(() => {
    const techStep = techChildren.length > 1 ? 470 / (techChildren.length - 1) : 0;
    const designStep = designChildren.length > 1 ? 470 / (designChildren.length - 1) : 0;
    return {
      width: 1000,
      height: 600,
      rootX: 500,
      rootY: 300,
      techX: 705,
      techY: 300,
      designX: 295,
      designY: 300,
      techLeaves: techChildren.map((node, i) => ({
        node,
        x: 915,
        y: 65 + i * techStep,
      })),
      designLeaves: designChildren.map((node, i) => ({
        node,
        x: 85,
        y: 65 + i * designStep,
      })),
    };
  }, [techChildren, designChildren]);

  if (!dict || !t) return null;

  const isTechExpanded = expandedIds.includes('flow-tech') || matchedIds !== null;
  const isDesignExpanded = expandedIds.includes('flow-design') || matchedIds !== null;
  const selectedChildren = childMap.get(selectedNode.id) ?? [];

  const handleFullReset = () => {
    setSearchQuery('');
    setCategoryFilter('all');
    setViewMode('map');
    onReset();
  };

  const isHighlighted = (id: string) => (matchedIds ? matchedIds.has(id) : true);
  const isFilteringActive = matchedIds !== null;
  const matchCount = matchedIds ? matchedIds.size : localizedNodes.length;

  return (
    <section
      id="tree"
      className="border-b border-[#D4E2D6] bg-[#EDF4EE] py-24 lg:py-32"
      aria-labelledby="tree-section-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <span
                  className="flow-gradient-bar inline-block h-[2px] w-8 rounded-full"
                  aria-hidden="true"
                />
                <p className="font-display text-sm font-bold text-[#A23D20]">{t.eyebrow}</p>
              </div>
              <h2
                id="tree-section-heading"
                className="mt-3 font-display text-3xl font-black tracking-tight text-[#22102B] sm:text-4xl lg:text-[2.65rem]"
              >
                {t.heading}
              </h2>
              <p className="mt-4 max-w-[58ch] text-sm leading-[1.85] text-[#4A374C] sm:text-base">
                {t.subtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={handleFullReset}
              className="inline-flex w-fit shrink-0 items-center gap-2 rounded-2xl border border-[#E3CCB5] bg-[#FFF3E2] px-5 py-3 font-display text-xs font-extrabold text-[#22102B] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#22102B]/40"
              aria-label={t.resetAria}
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.resetLabel}</span>
            </button>
          </div>
        </Reveal>

        <Reveal delayMs={60}>
          <div className="mt-10 rounded-3xl border border-[#E3CCB5] bg-[#FFF3E2] p-5 shadow-[0_1px_2px_rgba(34,16,43,0.03),0_12px_32px_-16px_rgba(34,16,43,0.09)] sm:p-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="relative flex-1 lg:max-w-md">
                <Search
                  className="pointer-events-none absolute start-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#634E65]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  aria-label={t.searchAria}
                  className="w-full rounded-2xl border border-[#E3CCB5] bg-[#FFF1DC] py-3 pe-10 ps-11 text-sm text-[#22102B] placeholder:text-[#634E65]/75 focus:border-[#C7512F] focus:bg-[#FFF3E2] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute end-3.5 top-1/2 -translate-y-1/2 text-[#634E65] hover:text-[#22102B]"
                    aria-label={t.clearSearchAria}
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div
                  className="flex flex-wrap items-center gap-1 rounded-2xl bg-[#FFF1DC] p-1.5"
                  role="tablist"
                  aria-label={t.filterAria}
                >
                  {t.filters.map((option, idx) => {
                    const active = categoryFilter === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        tabIndex={active ? 0 : -1}
                        onClick={() => setCategoryFilter(option.id)}
                        onKeyDown={(e) => {
                          if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
                            e.preventDefault();
                            const step =
                              e.key === (dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight') ? 1 : -1;
                            const nextIdx = (idx + step + t.filters.length) % t.filters.length;
                            setCategoryFilter(t.filters[nextIdx].id);
                            const buttons =
                              e.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>(
                                '[role="tab"]'
                              );
                            buttons?.[nextIdx]?.focus();
                          }
                        }}
                        className={`min-h-[40px] whitespace-nowrap rounded-xl px-3.5 py-2 font-display text-xs font-bold transition-all ${
                          active
                            ? 'bg-[#22102B] text-[#FFF1DC] shadow-sm'
                            : 'text-[#4A374C] hover:text-[#22102B]'
                        }`}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>

                <div
                  className="hidden items-center gap-1 rounded-2xl bg-[#FFF1DC] p-1.5 lg:flex"
                  aria-label={t.viewToggleAria}
                >
                  <button
                    type="button"
                    onClick={() => setViewMode('map')}
                    className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl px-3.5 py-2 font-display text-xs font-bold transition-all ${
                      viewMode === 'map'
                        ? 'bg-[#FFF3E2] text-[#22102B] shadow-sm'
                        : 'text-[#4A374C] hover:text-[#22102B]'
                    }`}
                  >
                    <Network className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.viewMap}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('tree')}
                    className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl px-3.5 py-2 font-display text-xs font-bold transition-all ${
                      viewMode === 'tree'
                        ? 'bg-[#FFF3E2] text-[#22102B] shadow-sm'
                        : 'text-[#4A374C] hover:text-[#22102B]'
                    }`}
                  >
                    <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.viewTree}</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E3CCB5] pt-4">
              <nav aria-label={t.breadcrumbAria} className="flex flex-wrap items-center gap-1.5 text-xs">
                <span className="text-[#634E65]">{t.youAreAt}</span>
                {breadcrumb.map((crumb, idx) => {
                  const isLast = idx === breadcrumb.length - 1;
                  return (
                    <span key={crumb.id} className="inline-flex items-center gap-1.5">
                      {idx > 0 && (
                        <ChevronLeft
                          className="h-3.5 w-3.5 text-[#634E65]/70 ltr:-scale-x-100"
                          aria-hidden="true"
                        />
                      )}
                      <button
                        type="button"
                        onClick={() => onSelectNode(crumb.id)}
                        className={`rounded-lg px-2 py-0.5 font-display transition-colors ${
                          isLast
                            ? 'bg-[#F7DFD2] font-extrabold text-[#A23D20]'
                            : 'font-semibold text-[#22102B] hover:bg-[#FFF1DC]'
                        }`}
                      >
                        {crumb.title}
                      </button>
                    </span>
                  );
                })}
              </nav>

              <p role="status" aria-live="polite" className="text-xs font-medium tabular-nums text-[#634E65]">
                {isFilteringActive ? (
                  <>
                    {t.matchesLabel}{' '}
                    <strong className="font-display font-extrabold text-[#22102B]">
                      {matchCount}
                    </strong>
                  </>
                ) : (
                  <span className="sr-only">
                    {t.allNodesSr.replace('{count}', String(localizedNodes.length))}
                  </span>
                )}
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-8 grid items-start gap-8 xl:grid-cols-12">
          <div className="xl:col-span-8">
            {isFilteringActive && matchCount === 0 && (
              <div className="rounded-3xl border border-[#E3CCB5] bg-[#FFF3E2] p-12 text-center shadow-sm">
                <p className="font-display text-lg font-extrabold text-[#22102B]">
                  {t.noMatchTitle}
                </p>
                <p className="mt-2.5 text-sm leading-7 text-[#4A374C]">{t.noMatchHint}</p>
                <button
                  type="button"
                  onClick={handleFullReset}
                  className="flow-gradient-accent mt-6 inline-flex items-center gap-2 rounded-2xl px-6 py-3 font-display text-xs font-extrabold text-[#FFF1DC]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>{t.showAllBtn}</span>
                </button>
              </div>
            )}

            {!(isFilteringActive && matchCount === 0) && viewMode === 'map' && (
              <div className="hidden rounded-[2rem] border border-[#E3CCB5] bg-[#FFF3E2] p-5 shadow-[0_14px_32px_-20px_rgba(34,16,43,0.14)] lg:block">
                <div className="relative mx-auto w-full" style={{ aspectRatio: '1000 / 560' }} dir="ltr">
                  <svg
                    viewBox={`0 0 ${svgCanvas.width} ${svgCanvas.height}`}
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="flow-grad-tech" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#22102B" stopOpacity="0.95" />
                        <stop offset="100%" stopColor="#0E7C7B" stopOpacity="0.95" />
                      </linearGradient>
                      <linearGradient id="flow-grad-design" x1="100%" y1="0%" x2="0%" y2="0%">
                        <stop offset="0%" stopColor="#22102B" stopOpacity="0.95" />
                        <stop offset="55%" stopColor="#C7512F" stopOpacity="0.95" />
                        <stop offset="100%" stopColor="#E9A13B" stopOpacity="0.95" />
                      </linearGradient>
                    </defs>

                    <path
                      d={`M ${svgCanvas.rootX} ${svgCanvas.rootY} C ${svgCanvas.rootX + 85} ${svgCanvas.rootY}, ${svgCanvas.techX - 85} ${svgCanvas.techY}, ${svgCanvas.techX} ${svgCanvas.techY}`}
                      fill="none"
                      stroke="url(#flow-grad-tech)"
                      strokeWidth={activePathIds.has('flow-tech') ? 4 : 2.5}
                      strokeOpacity={activePathIds.has('flow-tech') ? 1 : 0.45}
                      className="transition-opacity duration-300"
                    />

                    <path
                      d={`M ${svgCanvas.rootX} ${svgCanvas.rootY} C ${svgCanvas.rootX - 85} ${svgCanvas.rootY}, ${svgCanvas.designX + 85} ${svgCanvas.designY}, ${svgCanvas.designX} ${svgCanvas.designY}`}
                      fill="none"
                      stroke="url(#flow-grad-design)"
                      strokeWidth={activePathIds.has('flow-design') ? 4 : 2.5}
                      strokeOpacity={activePathIds.has('flow-design') ? 1 : 0.45}
                      className="transition-opacity duration-300"
                    />

                    {isTechExpanded &&
                      svgCanvas.techLeaves.map(({ node, x, y }) => {
                        const isActivePath = activePathIds.has(node.id);
                        const active = isHighlighted(node.id);
                        return (
                          <path
                            key={node.id}
                            d={`M ${svgCanvas.techX} ${svgCanvas.techY} C ${svgCanvas.techX + 68} ${svgCanvas.techY}, ${x - 85} ${y}, ${x - 30} ${y}`}
                            fill="none"
                            stroke={isActivePath ? 'url(#flow-grad-tech)' : '#0E7C7B'}
                            strokeWidth={isActivePath ? 3.2 : 1.5}
                            strokeOpacity={active ? (isActivePath ? 1 : 0.34) : 0.1}
                            className="transition-opacity duration-300"
                          />
                        );
                      })}

                    {isDesignExpanded &&
                      svgCanvas.designLeaves.map(({ node, x, y }) => {
                        const isActivePath = activePathIds.has(node.id);
                        const active = isHighlighted(node.id);
                        return (
                          <path
                            key={node.id}
                            d={`M ${svgCanvas.designX} ${svgCanvas.designY} C ${svgCanvas.designX - 68} ${svgCanvas.designY}, ${x + 85} ${y}, ${x + 30} ${y}`}
                            fill="none"
                            stroke={isActivePath ? 'url(#flow-grad-design)' : '#C7512F'}
                            strokeWidth={isActivePath ? 3.2 : 1.5}
                            strokeOpacity={active ? (isActivePath ? 1 : 0.38) : 0.1}
                            className="transition-opacity duration-300"
                          />
                        );
                      })}
                  </svg>

                  <div
                    style={{ left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }}
                    className="pointer-events-none absolute z-10 aspect-square w-[21%] min-w-[152px] rounded-full border border-[#C7512F]/22 bg-[#C7512F]/[0.04]"
                    aria-hidden="true"
                  />
                  <div
                    style={{ left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }}
                    className="pointer-events-none absolute z-10 aspect-square w-[17.8%] min-w-[128px] rounded-full border border-dashed border-[#22102B]/15"
                    aria-hidden="true"
                  />

                  <button
                    type="button"
                    dir={dir}
                    onClick={() => onSelectNode('flow-root')}
                    aria-pressed={selectedNode.id === 'flow-root'}
                    style={{ left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }}
                    className={`flow-gradient-accent absolute z-20 flex aspect-square w-[15%] min-w-[112px] flex-col items-center justify-center rounded-full border-[5px] border-[#FFF3E2] p-2 text-center text-[#FFF1DC] shadow-[0_14px_38px_-10px_rgba(34,16,43,0.48)] transition-all duration-300 hover:scale-105 ${
                      selectedNode.id === 'flow-root'
                        ? 'ring-4 ring-[#C7512F]/55'
                        : 'ring-2 ring-[#22102B]/15'
                    }`}
                  >
                    <Layers className="mb-1 h-4 w-4 text-[#EFC7B5]" aria-hidden="true" />
                    <span className="font-display text-sm font-black leading-tight sm:text-base">
                      {t.rootLabel}
                    </span>
                    <span className="mt-1 line-clamp-2 text-[9px] leading-tight text-[#FFF1DC]/85">
                      {t.rootSlogan}
                    </span>
                  </button>

                  <div
                    dir={dir}
                    style={{ left: '70.5%', top: '50%', transform: 'translate(-50%, -50%)' }}
                    className="absolute z-10 w-[16.8%]"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        onSelectNode('flow-tech');
                        if (!isFilteringActive) onToggleExpand('flow-tech');
                      }}
                      aria-expanded={isTechExpanded}
                      className={`w-full rounded-2xl border-2 px-3.5 py-3 text-start transition-all duration-250 hover:-translate-y-0.5 ${
                        selectedNode.id === 'flow-tech'
                          ? 'border-[#22102B] bg-[#22102B] text-[#FFF1DC] shadow-[0_14px_30px_-10px_rgba(34,16,43,0.42)] ring-4 ring-[#22102B]/15'
                          : activePathIds.has('flow-tech')
                          ? 'border-[#22102B] bg-[#FFF3E2] text-[#22102B] shadow-md ring-2 ring-[#22102B]/12'
                          : 'border-[#22102B]/30 bg-[#FFF3E2] text-[#22102B] shadow-sm hover:border-[#22102B]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1.5">
                        <span className="inline-flex items-center gap-1.5 whitespace-nowrap font-display text-xs font-black">
                          <Wrench className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          {t.companyLabels.tech}
                        </span>
                        <span className="font-display text-xs font-bold opacity-80">
                          {isTechExpanded ? '−' : '+'}
                        </span>
                      </div>
                      <span
                        className={`mt-1 block truncate text-[10px] leading-snug ${
                          selectedNode.id === 'flow-tech' ? 'text-[#FFF1DC]/85' : 'text-[#634E65]'
                        }`}
                      >
                        {t.techShort}
                      </span>
                    </button>
                  </div>

                  <div
                    dir={dir}
                    style={{ left: '29.5%', top: '50%', transform: 'translate(-50%, -50%)' }}
                    className="absolute z-10 w-[16.8%]"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        onSelectNode('flow-design');
                        if (!isFilteringActive) onToggleExpand('flow-design');
                      }}
                      aria-expanded={isDesignExpanded}
                      className={`w-full rounded-2xl border-2 px-3.5 py-3 text-start transition-all duration-250 hover:-translate-y-0.5 ${
                        selectedNode.id === 'flow-design'
                          ? 'border-[#C7512F] bg-[#B64324] text-[#FFF1DC] shadow-[0_14px_30px_-10px_rgba(199,81,47,0.45)] ring-4 ring-[#C7512F]/20'
                          : activePathIds.has('flow-design')
                          ? 'border-[#C7512F] bg-[#FFF3E2] text-[#22102B] shadow-md ring-2 ring-[#C7512F]/18'
                          : 'border-[#C7512F]/35 bg-[#FFF3E2] text-[#22102B] shadow-sm hover:border-[#C7512F]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1.5">
                        <span className="inline-flex items-center gap-1.5 whitespace-nowrap font-display text-xs font-black">
                          <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          {t.companyLabels.design}
                        </span>
                        <span className="font-display text-xs font-bold opacity-80">
                          {isDesignExpanded ? '−' : '+'}
                        </span>
                      </div>
                      <span
                        className={`mt-1 block truncate text-[10px] leading-snug ${
                          selectedNode.id === 'flow-design' ? 'text-[#FFF1DC]/90' : 'text-[#634E65]'
                        }`}
                      >
                        {t.designShort}
                      </span>
                    </button>
                  </div>

                  {isTechExpanded &&
                    svgCanvas.techLeaves.map(({ node, y }) => {
                      const isSelected = selectedNode.id === node.id;
                      const active = isHighlighted(node.id);
                      const tone = getCompanyTone(node.company);
                      return (
                        <button
                          key={node.id}
                          type="button"
                          dir={dir}
                          onClick={() => onSelectNode(node.id)}
                          aria-pressed={isSelected}
                          style={{
                            left: '90.2%',
                            top: `${(y / svgCanvas.height) * 100}%`,
                            transform: 'translate(-50%, -50%)',
                          }}
                          className={`absolute z-10 w-[18.6%] rounded-2xl border px-3 py-2.5 text-start transition-all duration-200 ${
                            isSelected ? tone.activeBg : tone.subtleBg
                          } ${active ? 'opacity-100' : 'opacity-25 hover:opacity-80'}`}
                        >
                          <span className="block truncate font-display text-[11.2px] font-extrabold leading-snug">
                            {node.title}
                          </span>
                          <span
                            className={`mt-0.5 block truncate text-[9.5px] ${
                              isSelected ? 'text-[#FFF1DC]/80' : 'text-[#634E65]'
                            }`}
                          >
                            {node.categoryLabel.split(' · ')[0]}
                          </span>
                        </button>
                      );
                    })}

                  {isDesignExpanded &&
                    svgCanvas.designLeaves.map(({ node, y }) => {
                      const isSelected = selectedNode.id === node.id;
                      const active = isHighlighted(node.id);
                      const tone = getCompanyTone(node.company);
                      return (
                        <button
                          key={node.id}
                          type="button"
                          dir={dir}
                          onClick={() => onSelectNode(node.id)}
                          aria-pressed={isSelected}
                          style={{
                            left: '9.8%',
                            top: `${(y / svgCanvas.height) * 100}%`,
                            transform: 'translate(-50%, -50%)',
                          }}
                          className={`absolute z-10 w-[18.6%] rounded-2xl border px-3 py-2.5 text-start transition-all duration-200 ${
                            isSelected ? tone.activeBg : tone.subtleBg
                          } ${active ? 'opacity-100' : 'opacity-25 hover:opacity-80'}`}
                        >
                          <span className="block truncate font-display text-[11.2px] font-extrabold leading-snug">
                            {node.title}
                          </span>
                          <span
                            className={`mt-0.5 block truncate text-[9.5px] ${
                              isSelected ? 'text-[#FFF1DC]/85' : 'text-[#634E65]'
                            }`}
                          >
                            {node.categoryLabel.split(' · ')[0]}
                          </span>
                        </button>
                      );
                    })}
                </div>
              </div>
            )}

            {!(isFilteringActive && matchCount === 0) && (
              <div
                className={`rounded-3xl border border-[#E3CCB5] bg-[#FFF3E2] p-5 shadow-[0_12px_32px_-16px_rgba(34,16,43,0.09)] sm:p-7 ${
                  viewMode === 'map' ? 'lg:hidden' : 'block'
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelectNode('flow-root')}
                  className={`flex w-full items-center justify-between gap-3 rounded-2xl border-2 px-5 py-4 text-start transition-all ${
                    selectedNode.id === 'flow-root'
                      ? 'flow-gradient-accent border-transparent text-[#FFF1DC] shadow-lg'
                      : 'border-[#22102B]/20 bg-[#FFF1DC] text-[#22102B] hover:border-[#22102B]'
                  }`}
                >
                  <div>
                    <span className="font-display text-lg font-black">{t.rootLabel}</span>
                    <span
                      className={`mt-0.5 block text-xs ${
                        selectedNode.id === 'flow-root' ? 'text-[#FFF1DC]/85' : 'text-[#634E65]'
                      }`}
                    >
                      {t.rootSlogan}
                    </span>
                  </div>
                  <Layers className="h-5 w-5 shrink-0 text-[#C7512F]" aria-hidden="true" />
                </button>

                <div className="mt-5 space-y-6 border-s border-[#E3CCB5] ps-4 sm:ps-6">
                  {[
                    {
                      id: 'flow-tech',
                      title: t.techBranchTitle,
                      subtitle: t.techBranchSub,
                      children: techChildren,
                      expanded: isTechExpanded,
                      tone: 'navy' as const,
                    },
                    {
                      id: 'flow-design',
                      title: t.designBranchTitle,
                      subtitle: t.designBranchSub,
                      children: designChildren,
                      expanded: isDesignExpanded,
                      tone: 'terracotta' as const,
                    },
                  ].map((branch) => {
                    const isBranchSelected = selectedNode.id === branch.id;
                    const visibleChildren = branch.children.filter((c) => isHighlighted(c.id));
                    return (
                      <div key={branch.id} className="space-y-3">
                        <div className="flex items-stretch gap-2.5">
                          <button
                            type="button"
                            onClick={() => onSelectNode(branch.id)}
                            className={`flex-1 rounded-2xl border px-4 py-3.5 text-start transition-all ${
                              isBranchSelected
                                ? branch.tone === 'navy'
                                  ? 'border-[#22102B] bg-[#22102B] text-[#FFF1DC] shadow-md'
                                  : 'border-[#C7512F] bg-[#B64324] text-[#FFF1DC] shadow-md'
                                : 'border-[#E3CCB5] bg-[#FFF1DC] text-[#22102B] hover:border-[#22102B]/40'
                            }`}
                          >
                            <span className="block font-display text-sm font-black">
                              {branch.title}
                            </span>
                            <span
                              className={`mt-0.5 block text-xs ${
                                isBranchSelected ? 'text-[#FFF1DC]/85' : 'text-[#634E65]'
                              }`}
                            >
                              {branch.subtitle}
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() => onToggleExpand(branch.id)}
                            aria-expanded={branch.expanded}
                            aria-label={(branch.expanded ? t.collapseAria : t.expandAria).replace(
                              '{title}',
                              branch.title
                            )}
                            className="inline-flex w-12 shrink-0 items-center justify-center rounded-2xl border border-[#E3CCB5] bg-[#FFF1DC] text-[#22102B] transition-colors hover:bg-[#FBE7D3]"
                          >
                            <ChevronDown
                              className={`h-4 w-4 transition-transform duration-200 ${
                                branch.expanded ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                        </div>

                        {branch.expanded && visibleChildren.length > 0 && (
                          <div className="grid gap-2.5 border-s border-[#E3CCB5] ps-4 sm:grid-cols-2">
                            {visibleChildren.map((child) => {
                              const active = selectedNode.id === child.id;
                              return (
                                <button
                                  key={child.id}
                                  type="button"
                                  onClick={() => onSelectNode(child.id)}
                                  className={`rounded-2xl border px-4 py-3 text-start transition-all ${
                                    active
                                      ? branch.tone === 'navy'
                                        ? 'border-[#22102B] bg-[#22102B] text-[#FFF1DC] shadow-md'
                                        : 'border-[#C7512F] bg-[#B64324] text-[#FFF1DC] shadow-md'
                                      : 'border-[#E3CCB5] bg-[#FFF3E2] text-[#22102B] hover:border-[#22102B]/35'
                                  }`}
                                >
                                  <span className="block font-display text-xs font-extrabold">
                                    {child.title}
                                  </span>
                                  <span
                                    className={`mt-1 block text-[11px] ${
                                      active ? 'text-[#FFF1DC]/80' : 'text-[#634E65]'
                                    }`}
                                  >
                                    {child.subtitle}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <aside
            aria-label={t.asideAria}
            aria-live="polite"
            className="xl:col-span-4 xl:sticky xl:top-24"
          >
            <div
              key={selectedNode.id}
              className="flow-panel-enter overflow-hidden rounded-3xl border border-[#E3CCB5] bg-[#FFF3E2] shadow-[0_2px_6px_rgba(34,16,43,0.04),0_20px_48px_-16px_rgba(34,16,43,0.12)]"
            >
              <div className="flow-gradient-bar h-1.5 w-full" aria-hidden="true" />

              {selectedNode.imageKey && (
                <SafeMedia
                  imageKey={selectedNode.imageKey}
                  className="h-48 w-full"
                  imgClassName="h-full w-full object-cover"
                />
              )}

              <div className="p-7">
                <div className="flex items-center justify-between gap-3 text-xs text-[#634E65]">
                  <span>{selectedNode.categoryLabel}</span>
                  <span className="font-display font-bold">
                    {t.companyLabels[selectedNode.company]}
                  </span>
                </div>

                <h3 className="mt-2.5 font-display text-2xl font-black leading-snug text-[#22102B]">
                  {selectedNode.title}
                </h3>
                <p className="mt-1.5 font-display text-sm font-bold text-[#A23D20]">
                  {selectedNode.subtitle}
                </p>

                <p className="mt-4 text-sm leading-[1.85] text-[#4A374C]">
                  {selectedNode.description}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-[#E3CCB5] pt-5 text-sm text-[#2B1B2E]">
                  {selectedNode.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 leading-7">
                      <span
                        className={`mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                          selectedNode.company === 'design'
                            ? 'bg-[#B64324]'
                            : selectedNode.company === 'tech'
                            ? 'bg-[#0E7C7B]'
                            : 'bg-[#22102B]'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-5 border-t border-[#E3CCB5] pt-4 text-xs leading-7 text-[#634E65]">
                  <span className="font-display font-bold text-[#22102B]">{t.keywordsLabel} </span>
                  {selectedNode.keywords.join(' · ')}
                </p>

                {selectedChildren.length > 0 && (
                  <div className="mt-5 border-t border-[#E3CCB5] pt-4">
                    <p className="mb-2.5 font-display text-xs font-bold text-[#22102B]">
                      {t.connectedBranches}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {selectedChildren.map((child) => (
                        <button
                          key={child.id}
                          type="button"
                          onClick={() => onSelectNode(child.id)}
                          className="rounded-xl border border-[#E3CCB5] bg-[#FFF1DC] px-3 py-1.5 font-display text-[11px] font-bold text-[#22102B] transition-colors hover:border-[#A23D20] hover:text-[#A23D20]"
                        >
                          {child.title}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <a
                  href={buildWhatsAppUrl(selectedNode.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-7 inline-flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3.5 font-display text-sm font-extrabold text-[#FFF1DC] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg ${
                    selectedNode.company === 'design'
                      ? 'bg-[#B64324] hover:bg-[#9A371B]'
                      : 'bg-[#22102B] hover:bg-[#341A42]'
                  }`}
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{selectedNode.ctaLabel}</span>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
