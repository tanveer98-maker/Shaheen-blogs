const { DateTime } = require("luxon");

module.exports = function (eleventyConfig) {
  // Passthrough copies
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy("src/admin");
  eleventyConfig.addPassthroughCopy("src/posts/images");

  // Date filter
  eleventyConfig.addFilter("readableDate", (dateObj) => {
    return DateTime.fromJSDate(new Date(dateObj), { zone: "utc" }).toFormat(
      "dd LLL yyyy"
    );
  });

  // Excerpt filter
  eleventyConfig.addFilter("excerpt", (content) => {
    if (!content) return "";
    const stripped = content.replace(/(<([^>]+)>)/gi, "");
    return stripped.substring(0, 160) + "...";
  });

  // Collections - all posts sorted newest first
  eleventyConfig.addCollection("posts", function (collectionApi) {
    return collectionApi.getFilteredByGlob("src/posts/*.md").sort((a, b) => {
      return b.date - a.date;
    });
  });

  // Collection by category
  eleventyConfig.addFilter("byCategory", (posts, category) => {
    return posts.filter((post) => post.data.category === category);
  });

  // Unique categories
  eleventyConfig.addFilter("uniqueCategories", (posts) => {
    const cats = posts.map((p) => p.data.category).filter(Boolean);
    return [...new Set(cats)];
  });

  eleventyConfig.addShortcode("year", () => `${new Date().getFullYear()}`);

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      data: "_data",
    },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    dataTemplateEngine: "njk",
  };
};
