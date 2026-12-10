---
layout: default
title: Blog
permalink: /blog/
description: Notes on NixOS, reproducible environments, developer tooling, and experiments worth keeping.
---

<section class="page-intro" aria-labelledby="blog-title">
  <p class="eyebrow">Writing</p>
  <h1 id="blog-title">Blog</h1>
  <p class="page-lede">
    Notes on NixOS, reproducible environments, developer tooling, and experiments
    worth keeping.
  </p>
</section>

<section class="post-section" aria-labelledby="all-posts-title">
  <div class="section-heading">
    <h2 id="all-posts-title">All posts</h2>
  </div>
  <div class="cards post-cards">
    {% for post in site.posts %}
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
