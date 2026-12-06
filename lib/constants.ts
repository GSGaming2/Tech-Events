interface EventItems {
  title: string;
  slug: string;
  description: string;
  date: string;
  location: string;
  image: string;
}

export const events: EventItems[] = [
  {
    title: "FOSDEM 2027",
    slug: "fosdem-2027",
    description:
      "A free, community-organized conference where open-source developers meet, share ideas, and collaborate.",
    date: "January 30–31, 2027",
    location: "ULB Solbosch Campus, Brussels, Belgium",
    image: "/images/event1.png",
  },
  {
    title: "CES 2027",
    slug: "ces-2027",
    description:
      "A major annual technology event showcasing emerging products, platforms, and ideas from across the industry.",
    date: "January 6–9, 2027",
    location: "Las Vegas, Nevada, USA",
    image: "/images/event2.png",
  },
  {
    title: "KubeCon + CloudNativeCon Europe 2027",
    slug: "kubecon-cloudnativecon-europe-2027",
    description:
      "The cloud-native community gathers for talks, collaboration, and hands-on learning about Kubernetes and open-source infrastructure.",
    date: "March 15–18, 2027",
    location: "Barcelona, Spain",
    image: "/images/event3.png",
  },
  {
    title: "PyCon US 2027",
    slug: "pycon-us-2027",
    description:
      "The Python community comes together for tutorials, talks, networking, and project sprints.",
    date: "May 12–18, 2027",
    location: "Long Beach Convention & Entertainment Center, Long Beach, California",
    image: "/images/event4.png",
  },
];