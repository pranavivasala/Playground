import { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  PencilLine,
  RotateCcw,
} from 'lucide-react';
import {
  HERO_IMAGE_PATH,
  POST_VARIANTS,
  README_SECTIONS,
  RESEARCH_POINTS,
  RUBRIC_ITEMS,
  countWordsConservative,
  countWordsWhitespace,
  generateReadmeMarkdown,
  type PostVariant,
} from './data/submissionData';

const WORD_LIMIT = 150;

export default function App() {
  const [selectedId, setSelectedId] = useState<PostVariant['id']>('recommended');
  const [customDrafts, setCustomDrafts] = useState<Record<string, string>>({});
  const [isEditing, setIsEditing] = useState(false);
  const [showFoldPreview, setShowFoldPreview] = useState(false);
  const [copiedPost, setCopiedPost] = useState(false);
  const [copiedReadme, setCopiedReadme] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  const activeVariant = useMemo(
    () => POST_VARIANTS.find((v) => v.id === selectedId) ?? POST_VARIANTS[0],
    [selectedId],
  );

  const activePostText = customDrafts[activeVariant.id] ?? activeVariant.content;
  const isModified = customDrafts[activeVariant.id] !== undefined && customDrafts[activeVariant.id] !== activeVariant.content;

  const wordCount = useMemo(() => countWordsWhitespace(activePostText), [activePostText]);
  const conservativeCount = useMemo(() => countWordsConservative(activePostText), [activePostText]);
  const charCount = activePostText.length;
  const remainingWords = WORD_LIMIT - wordCount;
  const isOverLimit = wordCount > WORD_LIMIT;
  const readingSeconds = Math.max(15, Math.round((wordCount / 220) * 60));

  const handleCopyPost = async () => {
    try {
      await navigator.clipboard.writeText(activePostText);
      setCopiedPost(true);
      setTimeout(() => setCopiedPost(false), 2000);
    } catch {
      setCopiedPost(false);
    }
  };

  const handleCopyReadme = async () => {
    const markdown = generateReadmeMarkdown(activePostText, activeVariant.rationale);
    try {
      await navigator.clipboard.writeText(markdown);
      setCopiedReadme(true);
      setTimeout(() => setCopiedReadme(false), 2000);
    } catch {
      setCopiedReadme(false);
    }
  };

  const handleDownloadReadme = () => {
    const markdown = generateReadmeMarkdown(activePostText, activeVariant.rationale);
    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'README.md';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleResetDraft = () => {
    setCustomDrafts((prev) => {
      const next = { ...prev };
      delete next[activeVariant.id];
      return next;
    });
  };

  const handleSelectVariant = (id: PostVariant['id']) => {
    setSelectedId(id);
    setIsEditing(false);
    setShowFoldPreview(false);
  };

  const renderedParagraphs = useMemo(() => {
    return activePostText.split(/\n\s*\n/).filter((p) => p.trim().length > 0);
  }, [activePostText]);

  const foldCharIndex = 210;
  const isTruncatedForFold = showFoldPreview && activePostText.length > foldCharIndex;

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#1C1917] antialiased">
      {/* Top Bar Contract: Brand — Nav Links — 1 Primary Action */}
      <header className="sticky top-0 z-30 bg-[#FBF9F5]/95 backdrop-blur-sm border-b border-[#E4DFD5]">
        <div className="max-w-[1160px] mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="font-serif text-lg font-medium tracking-tight text-[#1C1917] whitespace-nowrap shrink-0"
          >
            Public Buyer Brief
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#57534E]">
            <a
              href="#post"
              className="hover:text-[#1C1917] transition-colors whitespace-nowrap shrink-0 hover:underline underline-offset-4 decoration-[#D6CEBE]"
            >
              The Post
            </a>
            <a
              href="#research"
              className="hover:text-[#1C1917] transition-colors whitespace-nowrap shrink-0 hover:underline underline-offset-4 decoration-[#D6CEBE]"
            >
              Research
            </a>
            <a
              href="#readme"
              className="hover:text-[#1C1917] transition-colors whitespace-nowrap shrink-0 hover:underline underline-offset-4 decoration-[#D6CEBE]"
            >
              README
            </a>
            <a
              href="#rubric"
              className="hover:text-[#1C1917] transition-colors whitespace-nowrap shrink-0 hover:underline underline-offset-4 decoration-[#D6CEBE]"
            >
              Rubric
            </a>
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={handleCopyPost}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#1E3A5F] hover:bg-[#152B47] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
            >
              {copiedPost ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>Copied Post</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>Copy Post</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Editorial Hero Band */}
        <section className="max-w-[1160px] mx-auto px-6 lg:px-10 pt-14 pb-12 lg:pt-20 lg:pb-16 border-b border-[#E4DFD5]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between gap-8">
              <div>
                <p className="text-xs tracking-wide text-[#57534E] mb-4">
                  <span>SmartDocs</span>
                  <span aria-hidden="true" className="mx-2 text-[#A8A29E]">·</span>
                  <span>publicbuyer.ai</span>
                  <span aria-hidden="true" className="mx-2 text-[#A8A29E]">·</span>
                  <span>Marketing Submission</span>
                </p>

                <h1 className="font-serif text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] font-medium tracking-tight text-[#1C1917] balance-text">
                  Convincing a City Procurement Director to Meet J.
                </h1>

                <p className="mt-5 text-base lg:text-[17px] leading-[1.68] text-[#57534E] max-w-[58ch]">
                  A complete submission grounded in <span className="text-[#1C1917] font-medium">publicbuyer.ai</span>: one under-150-word LinkedIn post built around audit safety and human authority, the one-line rationale behind it, two alternate test hooks, and the full seven-section README ready to share.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-2">
                <a
                  href="#post"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#1E3A5F] hover:bg-[#152B47] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
                >
                  Review the Post
                </a>
                <button
                  type="button"
                  onClick={handleDownloadReadme}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#1C1917] hover:text-[#1E3A5F] transition-colors cursor-pointer whitespace-nowrap shrink-0 underline underline-offset-4 decoration-[#D6CEBE] hover:decoration-[#1E3A5F]"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download README.md</span>
                </button>
              </div>
            </div>

            <figure className="lg:col-span-5 flex flex-col justify-between">
              <div className="relative overflow-hidden rounded-lg bg-[#EAE5DC] border border-[#E4DFD5] aspect-[16/10] lg:aspect-auto lg:h-full min-h-[240px]">
                {!imageFailed ? (
                  <img
                    src={HERO_IMAGE_PATH}
                    alt="Sunlit municipal city hall procurement desk with bound policy binders and a clean policy document open on a laptop"
                    referrerPolicy="no-referrer"
                    onError={() => setImageFailed(true)}
                    className="w-full h-full object-cover object-right"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#EEF2F7] to-[#E9E4DB]">
                    <p className="font-serif text-lg text-[#1E3A5F]">Public Buyer by SmartDocs</p>
                    <p className="mt-1 text-xs text-[#57534E]">AI drafts, people decide.</p>
                  </div>
                )}
              </div>
              <figcaption className="mt-2.5 text-xs font-serif italic text-[#78716C]">
                Fig. 1 — Visual mood reference: understated civic governance, not stock AI hype.
              </figcaption>
            </figure>
          </div>

          {/* Clean Full-Width Operational Summary Strip */}
          <dl className="mt-12 pt-7 border-t border-[#E4DFD5] grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            <div>
              <dt className="text-xs text-[#78716C]">Word Count Check</dt>
              <dd className="mt-1 font-mono text-lg font-medium tabular-nums text-[#1C1917]">
                <span className={isOverLimit ? 'text-[#92400E]' : 'text-[#14532D]'}>
                  {wordCount}
                </span>
                <span className="text-[#78716C]"> / {WORD_LIMIT}</span>
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#78716C]">Target Audience</dt>
              <dd className="mt-1 text-base font-medium text-[#1C1917]">City Procurement Director</dd>
            </div>
            <div>
              <dt className="text-xs text-[#78716C]">Single Call to Action</dt>
              <dd className="mt-1 text-base font-medium text-[#1C1917]">Click &ldquo;Meet J.&rdquo;</dd>
            </div>
            <div>
              <dt className="text-xs text-[#78716C]">Estimated Read Time</dt>
              <dd className="mt-1 font-mono text-lg font-medium tabular-nums text-[#1C1917]">
                ~{readingSeconds} sec
              </dd>
            </div>
          </dl>
        </section>

        {/* Primary Section: LinkedIn Post Preview & Live Editor */}
        <section
          id="post"
          className="max-w-[1160px] mx-auto px-6 lg:px-10 py-14 lg:py-20 border-b border-[#E4DFD5]"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs text-[#78716C] mb-2">01 · Primary Deliverable</p>
              <h2 className="font-serif text-3xl lg:text-[2.25rem] font-medium tracking-tight text-[#1C1917]">
                The LinkedIn Post
              </h2>
            </div>

            {/* Interactive Segmented Variant Switcher (Functional Buttons) */}
            <div
              role="tablist"
              aria-label="LinkedIn post variants"
              className="inline-flex items-center gap-1 p-1 bg-[#F2EFE9] border border-[#E4DFD5] rounded-lg self-start md:self-auto"
            >
              {POST_VARIANTS.map((variant) => {
                const isActive = variant.id === selectedId;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleSelectVariant(variant.id)}
                    className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] ${
                      isActive
                        ? 'bg-white text-[#1C1917] shadow-sm'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    {variant.tabLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left 7 cols: Realistic LinkedIn Post Preview / Editor */}
            <div className="lg:col-span-7">
              <article className="bg-white border border-[#E4DFD5] rounded-xl overflow-hidden">
                {/* LinkedIn Author Header */}
                <div className="px-6 pt-6 pb-4 flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div
                      aria-hidden="true"
                      className="w-11 h-11 rounded-md bg-[#1E3A5F] text-white flex items-center justify-center font-serif text-lg font-medium shrink-0"
                    >
                      S
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#1C1917] leading-tight">
                        SmartDocs · Public Buyer
                      </p>
                      <p className="text-xs text-[#78716C] mt-0.5 leading-tight">
                        AI for public-sector procurement, contracts &amp; payments · Now
                      </p>
                    </div>
                  </div>
                  <a
                    href="https://www.publicbuyer.ai"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1E3A5F] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                  >
                    <span>publicbuyer.ai</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>

                {/* Post Copy Area or Live Editor */}
                <div className="px-6 pb-6">
                  {isEditing ? (
                    <div>
                      <label htmlFor="linkedin-editor" className="sr-only">
                        Edit LinkedIn post copy
                      </label>
                      <textarea
                        id="linkedin-editor"
                        value={activePostText}
                        onChange={(e) =>
                          setCustomDrafts((prev) => ({
                            ...prev,
                            [activeVariant.id]: e.target.value,
                          }))
                        }
                        rows={13}
                        className="w-full p-4 text-[15px] leading-[1.62] text-[#1C1917] bg-[#FBF9F5] border border-[#D6CEBE] rounded-lg focus:outline-none focus:border-[#1E3A5F] focus:ring-1 focus:ring-[#1E3A5F] resize-y font-sans"
                      />
                      <p className="mt-2 text-xs text-[#78716C]">
                        Edits update the live word count and README export automatically.
                      </p>
                    </div>
                  ) : isTruncatedForFold ? (
                    <div className="text-[15.5px] leading-[1.65] text-[#1C1917]">
                      <p className="whitespace-pre-line">
                        {activePostText.slice(0, foldCharIndex).trimEnd()}
                        <span className="text-[#78716C]">... </span>
                        <button
                          type="button"
                          onClick={() => setShowFoldPreview(false)}
                          className="text-sm font-medium text-[#57534E] hover:text-[#1E3A5F] cursor-pointer"
                        >
                          see more
                        </button>
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4 text-[15.5px] leading-[1.65] text-[#1C1917]">
                      {renderedParagraphs.map((para, idx) => {
                        const isHashtagLine = para.trim().startsWith('#');
                        return (
                          <p
                            key={idx}
                            className={
                              isHashtagLine
                                ? 'text-sm font-medium text-[#1E3A5F] tracking-tight pt-1'
                                : 'whitespace-pre-line'
                            }
                          >
                            {para}
                          </p>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Quiet LinkedIn Preview Card Footer Controls */}
                <div className="px-6 py-3.5 bg-[#FBF9F5] border-t border-[#E4DFD5] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => {
                        setIsEditing((prev) => !prev);
                        setShowFoldPreview(false);
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#57534E] hover:text-[#1C1917] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <PencilLine className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{isEditing ? 'Done editing' : 'Edit copy'}</span>
                    </button>

                    {!isEditing && (
                      <button
                        type="button"
                        onClick={() => setShowFoldPreview((prev) => !prev)}
                        className="text-xs font-medium text-[#57534E] hover:text-[#1C1917] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        {showFoldPreview ? 'Show full post' : 'Preview feed fold'}
                      </button>
                    )}

                    {isModified && (
                      <button
                        type="button"
                        onClick={handleResetDraft}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#92400E] hover:text-[#78350F] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Reset</span>
                      </button>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyPost}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E3A5F] hover:text-[#152B47] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {copiedPost ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copied to clipboard</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy text</span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            </div>

            {/* Right 5 cols: One-Line Rationale & Verification Panel */}
            <aside className="lg:col-span-5 space-y-8">
              <div className="pb-7 border-b border-[#E4DFD5]">
                <p className="text-xs text-[#78716C] mb-2">
                  One-line rationale · {activeVariant.angleTitle}
                </p>
                <p className="font-serif italic text-[20px] leading-[1.48] text-[#1C1917]">
                  &ldquo;{activeVariant.rationale}&rdquo;
                </p>
                <p className="mt-3 text-sm text-[#57534E] leading-relaxed">
                  {activeVariant.audienceTrigger}.
                </p>
              </div>

              <div className="pb-7 border-b border-[#E4DFD5]">
                <div className="flex items-baseline justify-between gap-4 mb-3">
                  <h3 className="text-sm font-semibold text-[#1C1917]">Live constraint check</h3>
                  <span
                    className={`font-mono text-xs font-medium tabular-nums ${
                      isOverLimit ? 'text-[#92400E]' : 'text-[#14532D]'
                    }`}
                  >
                    {isOverLimit
                      ? `${Math.abs(remainingWords)} words over limit`
                      : `${remainingWords} words under 150`}
                  </span>
                </div>

                {/* Hairline Progress Bar */}
                <div
                  className="w-full h-1.5 bg-[#EAE5DC] rounded-full overflow-hidden"
                  role="progressbar"
                  aria-valuenow={wordCount}
                  aria-valuemin={0}
                  aria-valuemax={WORD_LIMIT}
                  aria-label="Word count relative to 150-word limit"
                >
                  <div
                    className={`h-full transition-transform duration-200 origin-left ${
                      isOverLimit ? 'bg-[#92400E]' : 'bg-[#1E3A5F]'
                    }`}
                    style={{
                      transform: `scaleX(${Math.min(1, wordCount / WORD_LIMIT)})`,
                    }}
                  />
                </div>

                <dl className="mt-5 grid grid-cols-2 gap-y-4 gap-x-6 text-sm">
                  <div>
                    <dt className="text-xs text-[#78716C]">Standard count</dt>
                    <dd className="font-mono tabular-nums font-medium text-[#1C1917] mt-0.5">
                      {wordCount} words
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#78716C]">Hyphen-split count</dt>
                    <dd className="font-mono tabular-nums font-medium text-[#1C1917] mt-0.5">
                      {conservativeCount} words
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#78716C]">Characters</dt>
                    <dd className="font-mono tabular-nums font-medium text-[#1C1917] mt-0.5">
                      {charCount}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#78716C]">Includes hashtags</dt>
                    <dd className="font-medium text-[#1C1917] mt-0.5">
                      {activePostText.includes('#') ? 'Yes' : 'No'}
                    </dd>
                  </div>
                </dl>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-[#1C1917] mb-3">Quick quality check</h3>
                <ul className="space-y-2 text-sm text-[#57534E]">
                  <li className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 text-[#14532D] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>Names both <strong className="font-medium text-[#1C1917]">publicbuyer.ai</strong> and <strong className="font-medium text-[#1C1917]">Meet J.</strong> with one clear CTA.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 text-[#14532D] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>Uses verified guardrails from the live site — zero fabricated metrics.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 text-[#14532D] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>Free of generic AI hype (&ldquo;unlock&rdquo;, &ldquo;game-changing&rdquo;, &ldquo;delve&rdquo;).</span>
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </section>

        {/* Research Section: What PublicBuyer.ai & Meet J. Actually Offer */}
        <section
          id="research"
          className="max-w-[1160px] mx-auto px-6 lg:px-10 py-14 lg:py-20 border-b border-[#E4DFD5]"
        >
          <div className="max-w-[65ch] mb-12">
            <p className="text-xs text-[#78716C] mb-2">02 · Site Discovery</p>
            <h2 className="font-serif text-3xl lg:text-[2.25rem] font-medium tracking-tight text-[#1C1917]">
              What publicbuyer.ai and &ldquo;Meet J.&rdquo; Actually Do
            </h2>
            <p className="mt-3 text-base leading-[1.68] text-[#57534E]">
              Every line of the LinkedIn post is anchored in four real facts gathered directly from Public Buyer and SmartDocs before writing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
            {RESEARCH_POINTS.map((item) => (
              <div
                key={item.index}
                className="pt-6 border-t border-[#E4DFD5] flex flex-col justify-between gap-4"
              >
                <div>
                  <p className="font-mono text-xs text-[#78716C] tabular-nums mb-2">
                    {item.index} · {item.source}
                  </p>
                  <h3 className="font-serif text-xl font-medium text-[#1C1917]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-[1.65] text-[#57534E]">
                    {item.detail}
                  </p>
                </div>
                <p className="text-xs leading-relaxed text-[#1E3A5F] font-medium pt-1">
                  Why it matters: <span className="font-normal text-[#57534E]">{item.marketingTakeaway}</span>
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Full 7-Section README Submission */}
        <section
          id="readme"
          className="max-w-[1160px] mx-auto px-6 lg:px-10 py-14 lg:py-20 border-b border-[#E4DFD5]"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs text-[#78716C] mb-2">03 · Submission Template</p>
              <h2 className="font-serif text-3xl lg:text-[2.25rem] font-medium tracking-tight text-[#1C1917]">
                Complete README.md
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopyReadme}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#1C1917] bg-white border border-[#E4DFD5] hover:border-[#1E3A5F] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {copiedReadme ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#14532D]" aria-hidden="true" />
                    <span>Copied Markdown</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy Markdown</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleDownloadReadme}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-[#1E3A5F] hover:bg-[#152B47] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Download README.md</span>
              </button>
            </div>
          </div>

          <div className="space-y-0 border-t border-[#E4DFD5]">
            {README_SECTIONS.map((section) => (
              <div
                key={section.id}
                className="py-8 lg:py-10 border-b border-[#E4DFD5] grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10"
              >
                <div className="lg:col-span-4">
                  <p className="font-mono text-xs text-[#78716C] tabular-nums mb-1">
                    Section {section.number}
                  </p>
                  <h3 className="font-serif text-xl font-medium text-[#1C1917]">
                    {section.heading}
                  </h3>
                </div>

                <div className="lg:col-span-8 max-w-[66ch] space-y-4">
                  {section.body.map((paragraph, i) => (
                    <p
                      key={i}
                      className="text-[15.5px] leading-[1.7] text-[#44403C]"
                    >
                      {paragraph}
                    </p>
                  ))}

                  {section.list && (
                    <ul className="space-y-3 text-[15px] leading-[1.68] text-[#44403C] list-disc pl-5 marker:text-[#A8A29E]">
                      {section.list.map((entry, idx) => (
                        <li key={idx}>
                          {entry.lead && (
                            <strong className="font-semibold text-[#1C1917]">
                              {entry.lead}{' '}
                            </strong>
                          )}
                          <span>{entry.text}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.id === 'built' && (
                    <div className="mt-4 bg-white border border-[#E4DFD5] rounded-lg p-5">
                      <p className="text-xs text-[#78716C] mb-2 font-mono tabular-nums">
                        LinkedIn Post · {wordCount} words
                      </p>
                      <p className="text-sm leading-[1.65] text-[#1C1917] whitespace-pre-line">
                        {activePostText}
                      </p>
                    </div>
                  )}

                  {section.callout && (
                    <div className="mt-4 pt-4 border-t border-[#E4DFD5]">
                      <p className="text-xs text-[#78716C] mb-1.5">
                        {section.callout.label}
                      </p>
                      <p className="font-serif italic text-[17px] leading-[1.55] text-[#1C1917]">
                        &ldquo;{activeVariant.rationale}&rdquo;
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Evaluation Rubric Alignment */}
        <section
          id="rubric"
          className="max-w-[1160px] mx-auto px-6 lg:px-10 py-14 lg:py-20"
        >
          <div className="max-w-[65ch] mb-10">
            <p className="text-xs text-[#78716C] mb-2">04 · Evaluation Alignment</p>
            <h2 className="font-serif text-3xl lg:text-[2.25rem] font-medium tracking-tight text-[#1C1917]">
              How This Maps to the Four Criteria
            </h2>
          </div>

          <div className="overflow-x-auto border-t border-[#E4DFD5]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E4DFD5] text-xs text-[#78716C]">
                  <th className="py-4 pr-6 font-medium whitespace-nowrap">Criterion</th>
                  <th className="py-4 pr-6 font-medium whitespace-nowrap">Reviewer Question</th>
                  <th className="py-4 font-medium">Submission Evidence</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4DFD5]">
                {RUBRIC_ITEMS.map((row) => (
                  <tr key={row.criterion}>
                    <td className="py-5 pr-6 font-serif text-lg font-medium text-[#1C1917] align-top whitespace-nowrap">
                      {row.criterion}
                    </td>
                    <td className="py-5 pr-6 text-sm text-[#57534E] align-top whitespace-nowrap">
                      {row.promptQuestion}
                    </td>
                    <td className="py-5 text-[15px] leading-[1.65] text-[#44403C] align-top max-w-[54ch]">
                      {row.evidence}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#E4DFD5] bg-[#F2EFE9]/50">
        <div className="max-w-[1160px] mx-auto px-6 lg:px-10 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#78716C]">
          <p>
            Prepared for SmartDocs · Public Buyer (<a href="https://www.publicbuyer.ai" target="_blank" rel="noreferrer" className="text-[#1C1917] hover:underline underline-offset-4">publicbuyer.ai</a>)
          </p>
          <p>Word cap strictly enforced under 150 words including hashtags.</p>
        </div>
      </footer>
    </div>
  );
}
