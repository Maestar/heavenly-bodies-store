Heavenly Bodies Blog

## blogs themselves

- individual markdown files, live in a blogPosts folder
- post index json file that we use to render the page of blog tiles that go to blog posts
- these markdown files are rendered by markdown-it on a blog-post component

## web page rendering for blog

the blog-page can render either the list of posts, or a blog post. The list of posts can be filtered by tags inside the post index or by date

Pseudo code:
<blog-page>
//if url = /blog <- probably can have filter additions

<div>x*<blog-card></blog-card></div>
//if url = /blog-post <-probably with additional id info
<blog-page .post-id="${postId}"></blog-page>
</blog-page>

## Publishing

- a deploy script that is run that only publishes the /blog-content folder to the correct path on the website.
- this deploy script is used both by me and puck.

## outstanding questions

- this makes routing even more complicated. We will need to solve routing for blog posts and product pages to be honest.
- is there an easy way to update the post index from data in a new post without doing it manually
