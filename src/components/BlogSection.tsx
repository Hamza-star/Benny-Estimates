import Image from "next/image";

export default function BlogSection() {
  const blogPosts = [
    {
      category: "BIM ESTIMATING",
      author: "by All You Know",
      title: "Estimating for Cost Management in ABC Industry",
      excerpt:
        "In the first evolving world of architecture, engineering, and construction (AEC)...",
      date: "September 3, 2015",
      authorName: "Andrew",
      image: "/BIM.jpg", // apni image ka path yahan dalna
    },
    {
      category: "FRAMING ESTIMATING",
      author: "by All You Know",
      title: "A Guide to Framing Estimating for WoodFrame Work",
      excerpt:
        "Framing estimating is a core component of construction planning, especially in wood...",
      date: "September 6, 2015",
      authorName: "Andrew",
      image: "/framing.jpg", // apni image ka path yahan dalna
    },
    {
      category: "PLUMBING COST ESTIMATOR",
      author: "Starts in a new company...",
      title: "Planning Cost Estimator – What It Is and Why It Matters",
      excerpt:
        "Planning a plumbing job whether it's fixing a field, installing a new fixture, or replaste...",
      date: "September 1, 2015",
      authorName: "Andrew",
      image: "/plumbing-estimator.jpg", // apni image ka path yahan dalna
    },
  ];

  return (
    <div className=" py-16 mb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold font-serif text-gray-900 mb-4 text-left">
            Stay Informed with Our Blog
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl text-left">
            Stay updated with the latest trends, best practices, and insights in
            construction estimating through our information blog.
          </p>
          <a
            href="#"
            className="inline-flex items-center font-semibold mt-4 group text-[#0163BE]"
          >
            Explore Our Blogs
            <span className="ml-1 group-hover:translate-x-1 transition-transform">
              →
            </span>
          </a>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              {/* Image Section */}
              <div className="relative h-48 w-full">
                <Image
                  src={post.image}
                  alt={post.category}
                  layout="fill"
                  objectFit="cover"
                  className="rounded-t-lg"
                />
              </div>

              <div className="p-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-[#0163BE]">
                    {post.category}
                  </span>
                  <span className="text-xs text-gray-500">
                    {post.date} by {post.authorName}
                  </span>
                </div>

                <h3 className="text-xl font-bold font-serif text-gray-900 mb-3">
                  {post.title}
                </h3>
                <p className="text-gray-600 mb-4">{post.excerpt}</p>

                <a
                  href="#"
                  className="inline-flex items-center font-medium group text-[#0163BE]"
                >
                  Read More
                  <span className="ml-1 group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
