export class BlogFetcher {
    constructor() {}

    async fetchPosts() {
        let postsIndexJson;
        const response = await fetch("../../assets/blog-posts/index.json");

        if (response.ok) {
            postsIndexJson = await response.text();
        } else {
            console.error("HTTP-Error: " + response.status);
        }

        const postsIndexParsed = JSON.parse(postsIndexJson, this.blogParser);

        return postsIndexParsed;
    }

    blogParser(key, value) {
        if (key === "date") return new Date(value);
        return value;
    }

    async fetchRecentPosts(numberOfPosts = 5) {
        const postsIndex = await this.fetchPosts();
        const sortedPosts = this.sortPostsByType("dateNewest", postsIndex);
        return sortedPosts.slice(0, numberOfPosts);
    }

    filterPostsByTags(tags = [], posts = []) {
        //TODO LATER
    }

    sortPostsByType(sortType = [], posts = []) {
        //TODO deal with this later, bulkified to keep functioning, but doesn't sort correctly.
        //TODO  we'll have sort types later: date, price, we'll need to sort by combinations of them correctly.
        for (const sort of sortType) {
            switch (sort) {
                case "dateNewest":
                    posts.sort((a, b) => b.date.getTime() - a.date.getTime());
                    break;
                case "dateOldest":
                    posts.sort((a, b) => a.date.getTime() - b.date.getTime());
                    break;
                default:
                    break;
            }
        }

        return posts;
    }

    getBlogTags(posts) {
        let tagSet = new Set();
        let tagOptions = [];

        for (const post of posts) {
            for (const tag of post.tags) {
                tagSet.add(tag);
            }
        }

        for (const tag of tagSet) {
            tagOptions.push({
                title: tag,
                value: tag
            });
        }

        return tagOptions;
    }
}
