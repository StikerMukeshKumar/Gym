function Blog() {
  return (
    <section id="blog" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">KNOWLEDGE BASE</div>
          <h2 className="section-title">
            LATEST <span className="accent-text">ARTICLES</span>
          </h2>
        </div>

        <div className="blog-grid">
          {/* Blog Card 1 */}
          <div className="blog-card">
            <div className="blog-img">📰</div>
            <div className="blog-body">
              <div className="blog-cat">NUTRITION</div>
              <h4>The Ultimate Guide to Bulking Without Fat Gain</h4>
              <p>
                Learn how to maximize muscle gain while keeping body fat in check
                with precision nutrition strategies...
              </p>
              <a href="#" className="blog-link">READ MORE →</a>
            </div>
          </div>

          {/* Blog Card 2 */}
          <div className="blog-card">
            <div className="blog-img">📰</div>
            <div className="blog-body">
              <div className="blog-cat">TRAINING</div>
              <h4>5 Reasons Your Squat Isn't Growing (And How to Fix It)</h4>
              <p>
                Common squat mistakes that are silently killing your leg gains,
                and the exact fixes from our head coach...
              </p>
              <a href="#" className="blog-link">READ MORE →</a>
            </div>
          </div>

          {/* Blog Card 3 */}
          <div className="blog-card">
            <div className="blog-img">📰</div>
            <div className="blog-body">
              <div className="blog-cat">MINDSET</div>
              <h4>The Psychology of Athletic Performance</h4>
              <p>
                Elite athletes train their minds as hard as their bodies. Here's
                the mental framework our pros use...
              </p>
              <a href="#" className="blog-link">READ MORE →</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Blog;