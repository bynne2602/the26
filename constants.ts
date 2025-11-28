import { NavItem, Project, Service, SocialLink, BlogPost, TeamMember } from "./types";

export const NAV_ITEMS: NavItem[] = [
  { label: "Work", label_vi: "Dự Án", href: "work" },
  { label: "Services", label_vi: "Dịch Vụ", href: "services" },
  { label: "Projects", label_vi: "Dự Án", href: "projects" },
  { label: "About Us", label_vi: "Về Chúng Tôi", href: "about" }, // Keep for legacy/other pages if needed
  { label: "Journal", label_vi: "Tin Tức", href: "blog" }, // Keep for legacy
  { label: "Contact", label_vi: "Liên Hệ", href: "contact" },
];

export const PROJECTS: Project[] = [
  {
    id: "1",
    slug: "neon-horizon",
    title: "Neon Horizon",
    title_vi: "Chân Trời Neon",
    category: "Digital Branding",
    category_vi: "Thương Hiệu Số",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1600",
    year: "2024",
    client: "CyberTech Industries",
    description: "A comprehensive rebrand for a leading cybersecurity firm, focusing on the concept of 'illumination in the darkness'. We created a dynamic visual identity that reacts to data inputs in real-time.",
    description_vi: "Tái định vị thương hiệu toàn diện cho một công ty an ninh mạng hàng đầu, tập trung vào khái niệm 'ánh sáng trong bóng tối'. Chúng tôi đã tạo ra một bộ nhận diện hình ảnh động phản ứng với dữ liệu đầu vào theo thời gian thực.",
    images: [
        "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1600",
        "https://images.unsplash.com/photo-1516110833967-0b5716ca1387?auto=format&fit=crop&q=80&w=1600"
    ]
  },
  {
    id: "2",
    slug: "urban-echo",
    title: "Urban Echo",
    title_vi: "Vọng Âm Đô Thị",
    category: "Web Experience",
    category_vi: "Trải Nghiệm Web",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1600",
    year: "2023",
    client: "Metropolis Architecture",
    description: "An immersive 3D portfolio for an avant-garde architecture firm. The website uses WebGL to allow users to walk through unbuilt structures.",
    description_vi: "Một portfolio 3D sống động cho một công ty kiến trúc tiên phong. Website sử dụng WebGL để cho phép người dùng đi dạo qua các công trình chưa được xây dựng.",
    images: [
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1600",
        "https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&q=80&w=1600"
    ]
  },
  {
    id: "3",
    slug: "silk-stone",
    title: "Silk & Stone",
    title_vi: "Lụa & Đá",
    category: "Art Direction",
    category_vi: "Chỉ Đạo Nghệ Thuật",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1600",
    year: "2024",
    client: "Luxe Interiors",
    description: "Editorial photography and art direction for a high-end interior design catalog. Mixing raw materials with soft textures.",
    description_vi: "Nhiếp ảnh biên tập và chỉ đạo nghệ thuật cho danh mục thiết kế nội thất cao cấp. Kết hợp vật liệu thô với kết cấu mềm mại.",
    images: [
         "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1600",
         "https://images.unsplash.com/photo-1616486338812-3dadae4b4f9d?auto=format&fit=crop&q=80&w=1600"
    ]
  },
  {
    id: "4",
    slug: "future-cast",
    title: "Future Cast",
    title_vi: "Tương Lai Số",
    category: "Development",
    category_vi: "Lập Trình",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=1600",
    year: "2023",
    client: "NextGen Media",
    description: "A high-performance streaming platform built with Next.js and custom video encoding pipelines.",
    description_vi: "Nền tảng phát trực tuyến hiệu suất cao được xây dựng bằng Next.js và quy trình mã hóa video tùy chỉnh.",
    images: [
        "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=1600"
    ]
  },
];

export const BLOG_POSTS: BlogPost[] = [
    {
        id: "101",
        slug: "future-of-web-design",
        title: "The Future of Web Design is Invisible",
        title_vi: "Tương Lai Của Thiết Kế Web Là Vô Hình",
        excerpt: "Why the best interfaces of tomorrow won't look like interfaces at all.",
        excerpt_vi: "Tại sao các giao diện tốt nhất của ngày mai sẽ không giống giao diện chút nào.",
        date: "Oct 12, 2024",
        category: "Opinion",
        category_vi: "Góc Nhìn",
        image: "https://images.unsplash.com/photo-1558655146-d09347e0b7a9?auto=format&fit=crop&q=80&w=800",
        content: "We are moving towards an era of ambient computing..."
    },
    {
        id: "102",
        slug: "ai-in-creativity",
        title: "AI as a Creative Partner, Not a Replacement",
        title_vi: "AI Là Đối Tác Sáng Tạo, Không Phải Sự Thay Thế",
        excerpt: "How we use Gemini and other tools to augment our design process.",
        excerpt_vi: "Cách chúng tôi sử dụng Gemini và các công cụ khác để tăng cường quy trình thiết kế.",
        date: "Sep 28, 2024",
        category: "Technology",
        category_vi: "Công Nghệ",
        image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=800",
        content: "The fear of AI replacing creatives is misplaced..."
    },
    {
        id: "103",
        slug: "typography-trends-2025",
        title: "Typography Trends to Watch in 2025",
        title_vi: "Xu Hướng Typography Đáng Chú Ý Năm 2025",
        excerpt: "Big, bold, and kinetic. Text is taking center stage.",
        excerpt_vi: "To, đậm và chuyển động. Văn bản đang chiếm vị trí trung tâm.",
        date: "Sep 15, 2024",
        category: "Design",
        category_vi: "Thiết Kế",
        image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=800",
        content: "Typography is no longer just about readability..."
    }
];

export const TEAM: TeamMember[] = [
    { name: "Sarah Jenkins", role: "Creative Director", role_vi: "Giám Đốc Sáng Tạo", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400" },
    { name: "David Chen", role: "Lead Developer", role_vi: "Trưởng Nhóm Lập Trình", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" },
    { name: "Elena Rodriguez", role: "Design Lead", role_vi: "Trưởng Nhóm Thiết Kế", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400" }
];

export const SERVICES: Service[] = [
  
  {
    id: "s1",
    title: "Brand Identity",
    title_vi: "Nhận Diện Thương Hiệu",
    description: "We craft visual systems that speak louder than words. From logo design to comprehensive brand guidelines.",
    description_vi: "Chúng tôi tạo ra các hệ thống hình ảnh có tiếng nói mạnh mẽ hơn lời nói. Từ thiết kế logo đến cẩm nang thương hiệu toàn diện.",
    tags: ["Strategy", "Visual Identity", "Tone of Voice"],
    tags_vi: ["Chiến Lược", "Hình Ảnh", "Giọng Văn"],
  },
  {
    id: "s2",
    title: "Digital Experience",
    title_vi: "Trải Nghiệm Số",
    description: "Immersive websites and applications built with cutting-edge technology and silky smooth interactions.",
    description_vi: "Các website và ứng dụng sống động được xây dựng bằng công nghệ tiên tiến và tương tác mượt mà.",
    tags: ["Web Design", "Development", "WebGL"],
    tags_vi: ["Thiết Kế Web", "Lập Trình", "WebGL"],
  },
  {
    id: "s3",
    title: "Content Production",
    title_vi: "Sản Xuất Nội Dung",
    description: "High-fidelity photography, video, and 3D motion graphics to elevate your brand's narrative.",
    description_vi: "Nhiếp ảnh chất lượng cao, video và đồ họa chuyển động 3D để nâng tầm câu chuyện thương hiệu của bạn.",
    tags: ["Photography", "Motion", "3D"],
    tags_vi: ["Nhiếp Ảnh", "Chuyển Động", "3D"],
  },
];

export const SOCIALS: SocialLink[] = [
  { name: "Instagram", url: "#" },
  { name: "LinkedIn", url: "#" },
  { name: "Behance", url: "#" },
  { name: "Twitter", url: "#" },
];

export const HERO_TEXT = {
  headline: "WE CRAFT DIGITAL LEGACIES",
  subheadline: "The 26 Creative is a design agency bridging the gap between functional technology and emotional storytelling.",
};