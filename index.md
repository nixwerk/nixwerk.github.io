---
layout: default
title: Home
description: Open-source developer tools and practical notes on NixOS, Python, reproducible environments, and developer workflows.
---

<section class="hero" aria-labelledby="home-title">
  <div class="hero-copy">
    <p class="eyebrow">Open source projects &amp; practical notes</p>
    <h1 id="home-title">Build it. Package it. Write it down.</h1>
    <p class="hero-lede">
      nixwerk is where I publish developer tools and field notes about NixOS,
      Python, reproducible environments, terminal workflows, and automation.
    </p>
    <div class="hero-actions">
      <a class="button button-primary" href="#projects">Browse projects</a>
      <a class="button button-secondary" href="{{ '/blog/' | relative_url }}">Read the blog</a>
    </div>
  </div>

  <aside class="hero-panel" aria-label="nixwerk site summary">
    <div class="hero-metrics">
      <div class="metric">
        <span class="metric-value">{{ site.data.projects | size }}</span>
        <span class="metric-label">Projects</span>
      </div>
      <div class="metric">
        <span class="metric-value">{{ site.posts | size }}</span>
        <span class="metric-label">Posts</span>
      </div>
    </div>
    <p>Tools, packages, and notes collected in one place.</p>
  </aside>
</section>

<section class="positioning" aria-labelledby="positioning-title">
  <div>
    <p class="eyebrow">Projects + field notes</p>
    <h2 id="positioning-title">Practical tools, reproducible setups, and the notes behind them.</h2>
  </div>
  <div>
    <p>
      The projects solve problems I run into in real workflows. The blog keeps
      the setup, recovery steps, experiments, and lessons around them easy to
      find later.
    </p>
  </div>
</section>

<section id="projects" class="project-section" aria-labelledby="projects-title">
  <div class="section-heading">
    <div>
      <p class="eyebrow">Open source</p>
      <h2 id="projects-title">Projects</h2>
    </div>
    <a class="section-link" href="https://github.com/nixwerk" rel="external noopener">
      View nixwerk on GitHub <span aria-hidden="true">↗</span>
    </a>
  </div>

  <div class="cards project-cards">
    {% for project in site.data.projects %}
      <article class="card project-card">
        <p class="card-label">Project</p>
        <h3>{{ project.name | escape }}</h3>
        <p>{{ project.description | escape }}</p>
        <div class="card-links">
          {% if project.site_docs_url %}
            <a href="{{ project.site_docs_url | relative_url }}">
              Docs <span aria-hidden="true">↗</span>
            </a>
          {% elsif project.homepage_url %}
            <a href="{{ project.homepage_url | escape }}" rel="external noopener">
              Documentation <span aria-hidden="true">↗</span>
            </a>
          {% endif %}
          <a href="{{ project.repo_url | escape }}" rel="external noopener">
            GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>
      </article>
    {% endfor %}
  </div>
</section>

<section class="post-section" aria-labelledby="recent-posts-title">
  <div class="section-heading">
    <div>
      <p class="eyebrow">Field notes</p>
      <h2 id="recent-posts-title">Recent posts</h2>
    </div>
    <a class="section-link" href="{{ '/blog/' | relative_url }}">
      All posts <span aria-hidden="true">→</span>
    </a>
  </div>

  <div class="cards post-cards">
    {% for post in site.posts limit:3 %}
      <article class="card post-card">
        <p class="post-meta">
          <time datetime="{{ post.date | date_to_xmlschema }}">
            {{ post.date | date: "%Y-%m-%d" }}
          </time>
        </p>
        <h3>
          <a href="{{ post.url | relative_url }}">{{ post.title | escape }}</a>
        </h3>
        <p>{{ post.excerpt | strip_html | strip_newlines | truncate: 180 | escape }}</p>
        <div class="card-links">
          <a href="{{ post.url | relative_url }}">
            Read post <span aria-hidden="true">→</span>
          </a>
        </div>
      </article>
    {% endfor %}
  </div>
</section>

<section class="next-step" aria-labelledby="docs-callout-title">
  <div>
    <p class="eyebrow">Documentation</p>
    <h2 id="docs-callout-title">Long-form docs live here too.</h2>
    <p>Browse the pydrime, syncengine, and vaultconfig documentation.</p>
  </div>
  <a class="button button-primary" href="{{ '/tools/' | relative_url }}">
    Browse tool documentation <span aria-hidden="true">→</span>
  </a>
</section>
