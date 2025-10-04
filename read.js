const urlParams = new URLSearchParams(window.location.search);
const blogId = parseInt(urlParams.get("id"));
const blog = blogs.find((b) => b.id === blogId);

if (blog) {
  document.getElementById("blog-title").textContent = blog.title;
  document.getElementById("breadcrumb-title").textContent = blog.title;
  document.getElementById("blog-author").textContent = blog.author;
  document.getElementById("blog-date").textContent = blog.date;
  document.getElementById("blog-readingtime").textContent =
    blog.readingTime || "";
  document.getElementById("blog-image").src = blog.image;
  document.getElementById("blog-image").alt = blog.title;
  document.getElementById("blog-content").innerHTML = blog.content;

  const tagsContainer = document.getElementById("blog-tags");
  blog.tags.forEach((tag) => {
    const span = document.createElement("span");
    span.textContent = tag;
    tagsContainer.appendChild(span);
  });
} else {
  document.querySelector(".article-container").innerHTML =
    "<p>Blog not found.</p>";
}
