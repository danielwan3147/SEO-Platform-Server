function Intro() {

return(
    <div>
    <section className="hero">
    <h2>Welcome to SEO Tools</h2>
    <p className="hero-text">
    A set of five focused tools to help you analyse, optimise, and create
    content for better search visibility. Choose a tool below to get started.
    </p>
    </section>

    <section id="on-page-checker" className="tool-intro">
    <h3>On-Page Checker</h3>
    <p>
    Analyse a single URL for on-page SEO: title tag, meta description,
    headings (H1–H6), images and alt text, and basic content structure.
    Get a clear snapshot of how well a page is optimised for search.
    </p>
    </section>

    <section id="technical-audit" className="tool-intro">
    <h3>Technical Audit</h3>
    <p>
    Run technical SEO checks on a URL: status codes, redirects, response
    headers, robots.txt, sitemap, and performance hints. Identify issues
    that can affect crawling and indexing.
    </p>
    </section>

    <section id="keyword-research" className="tool-intro">
    <h3>Keyword Research</h3>
    <p>
    Explore keyword ideas and metrics from seed keywords. Get suggestions
    and data to prioritise which terms to target in your content and
    campaigns.
    </p>
    </section>

    <section id="content-creation" className="tool-intro">
    <h3>Content Creation</h3>
    <p>
    Generate outlines or draft content based on a topic or URL. Provide
    a subject or page, optional guidelines, and get structured outlines
    or copy to build on.
    </p>
    </section>

    <section id="prompt-generation" className="tool-intro">
    <h3>Prompt Generation</h3>
    <p>
    Create SEO-focused prompts for AI tools. Enter a keyword or goal and
    get ready-made prompts for meta descriptions, headings, and other
    on-page elements.
    </p>
    </section>
    </div>
    )
}

export default Intro;