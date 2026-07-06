module.exports = function(eleventyConfig) {
  // Copy static assets
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/js");
  eleventyConfig.addPassthroughCopy("src/admin");
  eleventyConfig.addPassthroughCopy("src/images");

  // Filter for readable dates (e.g. "Jun 2, 2026")
  eleventyConfig.addFilter("postDate", (dateObj) => {
    let date = typeof dateObj === "string" ? new Date(dateObj) : dateObj;
    return new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      timeZone: "UTC"
    }).format(date);
  });

  // Filter for calculating reading time
  eleventyConfig.addFilter("readingTime", (content) => {
    if (!content) return 0;
    const wordsPerMinute = 200;
    const cleanContent = content.replace(/<\/?[^>]+(>|$)/g, "");
    const words = cleanContent.trim().split(/\s+/).filter(word => word.length > 0).length;
    return Math.max(1, Math.ceil(words / wordsPerMinute));
  });

  // Define posts collection sorted by date descending (newest first)
  eleventyConfig.addCollection("posts", function(collectionApi) {
    return collectionApi.getFilteredByGlob("src/posts/*.md").sort((a, b) => {
      return b.date - a.date;
    });
  });

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      data: "_data"
    }
  };
};
