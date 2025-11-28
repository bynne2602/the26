import { BlogPost, Project } from "../types";
import { BLOG_POSTS, PROJECTS } from "../constants";

// This service mimics a WordPress API client.
// In a real Headless WP setup, you would replace these mock returns with:
// const response = await fetch('https://your-wordpress-site.com/wp-json/wp/v2/posts');

export const wpService = {
  async getProjects(): Promise<Project[]> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));
    return PROJECTS;
  },

  async getProjectBySlug(slug: string): Promise<Project | undefined> {
    await new Promise(resolve => setTimeout(resolve, 600));
    return PROJECTS.find(p => p.slug === slug);
  },

  async getPosts(): Promise<BlogPost[]> {
    await new Promise(resolve => setTimeout(resolve, 800));
    return BLOG_POSTS;
  },

  async getPostBySlug(slug: string): Promise<BlogPost | undefined> {
    await new Promise(resolve => setTimeout(resolve, 600));
    return BLOG_POSTS.find(p => p.slug === slug);
  }
};