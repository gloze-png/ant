"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

// Type for a single blog
interface Blog {
  id: number | string;
  title: string;
  description: string;
  photo_url: string;
  date: string;
  category: string;
}

// Component
const BlogSection: React.FC = () => {
  const [blogs, setBlogs] = useState<Blog[]>([]);

  // Demo blog data
  useEffect(() => {
    const demoBlogs: Blog[] = [
      {
        id: 1,
        title: "How AI is Transforming Businesses in 2026",
        description:
          "Artificial Intelligence is redefining the business landscape, creating opportunities for automation, optimization, and innovation.",
        photo_url:
          "https://images.unsplash.com/photo-1612831660453-4b8d8f98cbe4?auto=format&fit=crop&w=800&q=80",
        date: "2025-12-23",
        category: "Technology",
      },
      {
        id: 2,
        title: "Understanding Web3: A Beginner's Guide",
        description:
          "Web3 is more than a buzzword. Learn how decentralized technologies are shaping the internet of tomorrow.",
        photo_url:
          "https://images.unsplash.com/photo-1593642634367-d91a135587b5?auto=format&fit=crop&w=800&q=80",
        date: "2025-12-20",
        category: "Web3",
      },
      {
        id: 3,
        title: "Top 10 Programming Languages to Learn in 2026",
        description:
          "Stay ahead of the curve by learning the programming languages that are in high demand for the upcoming year.",
        photo_url:
          "https://images.unsplash.com/photo-1581091870625-3bfa7f5f4b59?auto=format&fit=crop&w=800&q=80",
        date: "2025-12-15",
        category: "Programming",
      },
      {
        id: 4,
        title: "Design Thinking for Product Innovation",
        description:
          "Discover how design thinking can help teams solve complex problems and create products users love.",
        photo_url:
          "https://images.unsplash.com/photo-1601933470629-7c41b93f331d?auto=format&fit=crop&w=800&q=80",
        date: "2025-12-10",
        category: "Design",
      },
      {
        id: 5,
        title: "The Future of Remote Work and Collaboration",
        description:
          "Remote work is here to stay. Learn about tools and strategies to maximize productivity and team engagement.",
        photo_url:
          "https://images.unsplash.com/photo-1581091870625-3bfa7f5f4b59?auto=format&fit=crop&w=800&q=80",
        date: "2025-12-05",
        category: "Business",
      },
      {
        id: 6,
        title: "Cybersecurity Trends You Can't Ignore in 2026",
        description:
          "Protecting data is more important than ever. Understand the emerging cybersecurity threats and how to defend against them.",
        photo_url:
          "https://images.unsplash.com/photo-1618060932014-4deda4932554?q=80&w=2340&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        date: "2025-12-01",
        category: "Cybersecurity",
      },
    ];
    setBlogs(demoBlogs);
  }, []);

  return (
    <section className="py-12 md:py-16 px-4 md:px-[8%] xl:px-[12%]">
      <div className="max-w-6xl mx-auto mb-8">
        <span className="text-secondary bg-[#0f001a] px-3 py-2 font-semibold rounded-sm text-sm sm:text-base">
          Blog Post
        </span>
        <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold mt-4 text-white max-w-3xl">
          <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Breaking down complex tech topics into simple, actionable insights.
          </span>
        </h2>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogs.map((blog) => (
          <motion.article
            key={blog.id}
            className="group bg-transparent rounded-lg overflow-hidden shadow-lg"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            {/* Lazy-loaded image with blur */}
            <div className="relative aspect-video w-full overflow-hidden rounded-lg">
              <Image
                src={blog.photo_url}
                alt={blog.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                placeholder="blur"
                blurDataURL="/placeholder-blur.jpg" // use a small base64 or local image
              />
            </div>

            <div className="pt-4 px-2">
              <p className="text-xs font-semibold uppercase text-gray-300 mb-1">
                {blog.category} • {blog.date}
              </p>

              <Link href={`/blog/${blog.id}`}>
                <h3 className="text-lg font-bold text-white hover:text-indigo-400 transition">
                  {blog.title}
                </h3>
              </Link>

              <p className="text-sm text-gray-300 mt-2">{blog.description}</p>

              <Link
                href={`/blog/${blog.id}`}
                className="inline-block mt-3 px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white font-semibold rounded-md text-sm transition"
              >
                Read More
              </Link>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
};

export default BlogSection;
