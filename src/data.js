// உங்க details எல்லாம் இங்கே மட்டும் மாத்துங்க
export const profile = {
  name: "S.Prasanna",
  roles: ["Full Stack Developer", "Digital Marketer", "Video Editor"],
  about: "I build websites, grow brands online and edit videos.",
  city: "karur, India",
  email: "@coolking73800.com",
  photo: "/gojo.jpg",
  github: "https://github.com/",
  linkedin: "https://linkedin.com/",
};

// Skill சேர்க்க / நீக்க இங்கே மட்டும் மாத்துங்க
export const skills = [
  { name: "Full Stack", icon: "💻", items: "React, Node.js, MongoDB" },
  { name: "Digital Marketing", icon: "📈", items: "SEO, Social media, Ads" },
  { name: "Video Editing", icon: "🎬", items: "Premiere Pro, CapCut, Reels" },
  { name: "Graphic Design", icon: "🖌️", items: "Canva, Photoshop" },
];

const make = (id, title, tag) => ({
  id, title, tags: [tag],
  image: `https://picsum.photos/seed/project${id}/600/400`,
  desc: "Add a short line about your work here.",
  live: "#",
  code: "#",
});

export const projects = [
  make(1, "E-Commerce Website", "Full Stack"),
  make(2, "Social Media Campaign", "Digital Marketing"),
  make(3, "Promo Video", "Video Editing"),
  make(4, "Task Manager App", "Full Stack"),
];
