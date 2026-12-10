const config = {
  title: "Abhishek Kumar | Full-Stack Developer & AI/ML Enthusiast",
  description: {
    long: "Abhishek Kumar, a Full-Stack Developer and Computer Science undergraduate building web applications with MERN, Next.js, TypeScript, and Generative AI. Projects include Food Delivery & Live Tracking Platform, Grovli, and Chatly.",
    short:
      "Discover the portfolio of Abhishek Kumar, a Full-Stack Developer & AI/ML Enthusiast building interactive web experiences and scalable applications.",
  },
  keywords: [
    "Abhishek Kumar",
    "ABHISHEK K",
    "portfolio",
    "full-stack developer",
    "AI/ML enthusiast",
    "MERN stack",
    "Next.js",
    "TypeScript",
    "Generative AI",
    "RAG",
    "AI Agents",
    "Grovli",
    "Chatly",
    "Food Delivery Platform",
    "Bilaspur",
    "React",
    "Node.js",
    "MongoDB",
  ],
  author: "Abhishek Kumar",
  // hero line; reused as Person.description + llms.txt summary
  tagline: "Full-Stack Developer & AI/ML Enthusiast",
  email: "abhishek8888raj@gmail.com",
  resumeEmail: "abhisehk8888@gmail.com",
  phone: "+91 7557712212",
  location: "Bilaspur, Chhattisgarh, India",
  site: "https://abhishekkumar.dev",

  // for github stars button
  githubUsername: "abhishek23027kushwaha",
  githubRepo: "3d-portfolio",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  portfoliosHere: "https://github.com/abhishek23027kushwaha?tab=repositories",
  social: {
    twitter: "",
    linkedin: "https://www.linkedin.com/feed/",
    instagram: "",
    facebook: "",
    github: "https://github.com/abhishek23027kushwaha?tab=repositories",
    leetcode: "https://leetcode.com/u/abhishek_algo7122/",
  },
};
export { config };
