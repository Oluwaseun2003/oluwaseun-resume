/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "Oluwaseun ",
  title: "Hi all, I'm Oluwaseun Oluwafemi",
  subTitle: emoji(
    " A passionate Software Engineer 🚀 with extensive experience in building dynamic web applications using JavaScript, TypeScript, React, Next.js, Node.js, Java, and SpringBoot. Skilled in creating robust and scalable solutions with a keen eye for detail and a love for innovative technologies"),
  resumeLink:
    "https://drive.google.com/file/d/1i0fPiytJ5_ILnyD9pM2oUhVw_ljlPKtJ/view?usp=sharing", // Set to empty to hide the button
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/Oluwaseun2003",
  linkedin: "www.linkedin.com/in/oluwaseunoluwafemi/",
  gmail: "oluwafemioluwaseun421@gmail.com",
  // gitlab: "https://gitlab.com/OluwaseunFemi",
  // medium: "https://medium.com/@OluwaseunOliuwafemi",
  // stackoverflow: "https://stackoverflow.com/users/8332345/OluwaseunFemi",
  // Instagram, Twitter and Kaggle are also supported in the links!
  // To customize icons and social links, tweak src/components/SocialMedia
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "What I do",
  subTitle: "", // An enthusiastic Full Stack Developer with a strong desire to explore and master diverse tech stacks, continually expanding expertise and embracing new challenges in the ever-evolving world of technology
  skills: [
    emoji("⚡ Develop highly interactive Front end / User Interfaces for your web and mobile applications"),
    emoji("⚡ Build and maintain scalable back-end systems using NodeJS, Java, and other frameworks"),
    emoji("⚡ Develop and integrate RESTful APIs for seamless front-end and back-end communication"),
    emoji("⚡ Implement robust security measures and authentication processes"),
    emoji("⚡ Optimize application performance and enhance user experience"),
    emoji("⚡ Stay updated with the latest industry trends and emerging technologies"),
    emoji("⚡ Manage cloud infrastructure using AWS, Azure, or GCP"),
    emoji("⚡ Deploy, monitor, and maintain applications using Docker and Kubernetes"),
    emoji("⚡ Implement CI/CD pipelines with tools like Jenkins, GitHub Actions, or GitLab CI"),
    emoji("⚡ Use Infrastructure as Code (IaC) tools such as Terraform for automated provisioning"),
    emoji("⚡ Monitor system performance and ensure high availability using Prometheus, Grafana, or similar tools"),
    emoji("⚡ Contributed to MTN Uganda’s Madapi project, developing and deploying telecom APIs with Java Spring Boot, Docker, Kubernetes, and PostgreSQL"),
    emoji("⚡ Played a key role in the MTN Uganda migration project, successfully migrating large-scale enterprise microservices from OpenShift OKD 3 to OKD 4"),
    emoji("⚡ Implemented GitOps practices using ArgoCD for automated deployments and continuous delivery across Kubernetes environments")
  ],


  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

  softwareSkills: [
    {
      skillName: "html-5",
      fontAwesomeClassname: "fab fa-html5"
    },
    {
      skillName: "css3",
      fontAwesomeClassname: "fab fa-css3-alt"
    },
    {
      skillName: "sass",
      fontAwesomeClassname: "fab fa-sass"
    },
    {
      skillName: "JavaScript",
      fontAwesomeClassname: "fab fa-js"
    },
    {
      skillName: "reactjs",
      fontAwesomeClassname: "fab fa-react"
    },
    {
      skillName: "nodejs",
      fontAwesomeClassname: "fab fa-node"
    },
    {
      skillName: "swift",
      fontAwesomeClassname: "fab fa-swift"
    },
    {
      skillName: "npm",
      fontAwesomeClassname: "fab fa-npm"
    },
    {
      skillName: "sql-database",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "aws",
      fontAwesomeClassname: "fab fa-aws"
    },
    {
      skillName: "java",
      fontAwesomeClassname: "fab fa-java"
    },
    {
      skillName: "python",
      fontAwesomeClassname: "fab fa-python"
    },
    {
      skillName: "docker",
      fontAwesomeClassname: "fab fa-docker"
    },
    {
      skillName: "Containerization",
      fontAwesomeClassname: "fas fa-boxes"
    },
    {
      skillName: "Kubernetes",
      fontAwesomeClassname: "fab fa-kubernetes"
    },
    {
      skillName: "OKD",
      fontAwesomeClassname: "fab fa-redhat"
    }
  ],
  display: true
 // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName: "Covenant University",
      logo: require("./assets/images/covenant.jpeg"), // Make sure to have the correct logo image path
      subHeader: "Bachelor of Science in Computer Science",
      duration: "September 2024 - July 2028",
      desc: "Focused on software development, data structures, algorithms, database management, machine learning, and Artificial Intelligence",
      descBullets: [
      ]
    },
    {
      schoolName: "Yaba College of Technology",
      logo: require("./assets/images/Yabatech.png"), // Make sure to have the correct logo image path
      subHeader: "Bachelor of Science in Computer Science",
      duration: "July 2022 - March 2024",
      desc: "Developed a strong foundation in computer science principles, programming, and software engineering. Engaged in projects involving mobile application development and cloud computing.",
      descBullets: [
        "Achieved high marks in coursework, focusing on Java and web technologies.",
        "Conducted research on network security protocols and presented findings at a local tech conference.",
        "Actively participated in the Computer Science Club, organizing workshops and events."
      ]
    }
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: true, //Set it to true to show Proficiency Section
  experience: [
    // {
    //   Stack: "Frontend/Design", //Insert stack or technology you have experience in
    //   progressPercentage: "60%" //Insert relative proficiency in percentage
    // },
    // {
    //   Stack: "Backend",
    //   progressPercentage: "70%"
    // },
    // {
    //   Stack: "Programming",
    //   progressPercentage: "60%"
    // }
  ],
  displayCodersrank: false // Set true to display codersrank badges section need to changes your username in src/containers/skillProgress/skillProgress.js:17:62, defaults to false
};

// Work experience section

const workExperiences = {
  display: true, //Set it to true to show workExperiences Section
  experience: [
    {
      role: "Platform Engineer",
      company: "Atos (MTN)",
      companylogo: require("./assets/images/atos.jpeg"),
      date: "Nov. 2024 – Present",
      desc: "Managed containerized application deployments using OpenShift OKD and Kubernetes, ensuring scalability and high availability.",
      descBullets: [
        "Automated deployment pipelines and monitored infrastructure health to support seamless CI/CD process.",
        "Implemented GitOps practices using ArgoCD for automated deployments and continuous delivery across Kubernetes environments.",
      ]
    },
    {
      role: "Software Engineer",
      company: "Septa Softwares",
      companylogo: require("./assets/images/seppta.jpg"),
      date: "March. 2023 – Present",
      desc: "Collaborate with an agile team to develop multiple projects focusing on backend technologies.",
      descBullets: [
        "Designed and implemented robust backend solutions using Java, Spring Boot, TypeScript, and NodeJS"
      ]
    },
    {
      role: "Fullstack Engineer",
      company: "OneFlaretech Solutions",
      companylogo: require("./assets/images/onefl.jpeg"),
      date: "March. 2024 – Oct. 2024",
      desc: "Developed and maintained web and desktop applications for sales and point of sales (POS) system.",
      descBullets: [
        "Successfully integrated payment gateway solutions and implemented a wallet system.",
      ]
    },
    {
      role: "Frontend Engineer",
      company: "Eisoft Limited",
      companylogo: require("./assets/images/Eisoft-Logo.png"),
      date: "Jan. 2021 – Feb. 2022",
      desc: "Created and optimized dashboard web applications to meet customer requirements.",
      descBullets: [
        "Implemented best web design and development practices to enhance user experience and functionality.",
        "Collaborated with cross-functional teams to deliver high-quality products on time.",
      ]
    }
  ]
};
/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "true", // Set true or false to show Contact profile using Github, defaults to true
  display: true // Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const bigProjects = {
  title: "Major Projects",
  subtitle: "SOME STARTUPS AND COMPANIES THAT I HELPED TO CREATE THEIR TECH",
  projects: [
    {
      image: require("./assets/images/brandz.png"),
      projectName: "The Brandz & Mindz",
      projectDesc: "The Brandz & Mindz is a creative agency specializing in transforming imaginative concepts into powerful brands through strategic branding, high-impact designs, and precise print execution",
      footerLink: [
        {
          name: "Visit Website",
          url: "https://thebrandzandmindz.com/"
        }
        //  you can add extra buttons here.
      ]
    },
    {
      image: require("./assets/images/sep.png"),
      projectName: "Septa Softwares",
      projectDesc: "Septa Software is a technology company focused on delivering innovative products, services, and solutions. It specializes in mobile and web app development, digital transformation services, and offers Septa Academy, a platform for tech career training with flexible learning and expert mentorship.",
      footerLink: [
        {
          name: "Visit Website",
          url: "https://www.septasoftware.com/"
        }
      ]
    },
    {
      image: require("./assets/images/eisoft.png"),
      projectName: "Contentionary",
      projectDesc: "Eisoft Limited is a custom software design and development company that creates user-friendly, scalable websites, web apps, and mobile applications (Android and iOS).",
      footerLink: [
        {
          name: "Visit Website",
          url: "https://eisoftlimited.com/"
        }
      ]
    },
    {
      image: require("./assets/images/yct.png"),
      projectName: "Yabatech Student Portal",
      projectDesc: "Built a new dashboard for both student and teacher to manage their academics activities, exam allocation, payments, and much more.",
      footerLink: [
        {
          name: "Visit Dasboard",
          url: "https://yct-project.vercel.app/"
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: emoji("Achievements And Certifications 🏆 "),
  subtitle:
    "Achievements, Certifications, Award Letters and Some Cool Stuff that I have done !",

  achievementsCards: [
    {
      title: "Google Code-In Finalist",
      subtitle:
        "First Pakistani to be selected as Google Code-in Finalist from 4000 students from 77 different countries.",
      image: require("./assets/images/codeInLogo.webp"),
      imageAlt: "Google Code-In Logo",
      footerLink: [
        {
          name: "Certification",
          url: "https://drive.google.com/file/d/0B7kazrtMwm5dYkVvNjdNWjNybWJrbndFSHpNY2NFV1p4YmU0/view?usp=sharing"
        },
        {
          name: "Award Letter",
          url: "https://drive.google.com/file/d/0B7kazrtMwm5dekxBTW5hQkg2WXUyR3QzQmR0VERiLXlGRVdF/view?usp=sharing"
        },
        {
          name: "Google Code-in Blog",
          url: "https://opensource.googleblog.com/2019/01/google-code-in-2018-winners.html"
        }
      ]
    },
    {
      title: "Google Assistant Action",
      subtitle:
        "Developed a Google Assistant Action JavaScript Guru that is available on 2 Billion devices world wide.",
      image: require("./assets/images/googleAssistantLogo.webp"),
      imageAlt: "Google Assistant Action Logo",
      footerLink: [
        {
          name: "View Google Assistant Action",
          url: "https://assistant.google.com/services/a/uid/000000100ee688ee?hl=en"
        }
      ]
    },

    {
      title: "PWA Web App Developer",
      subtitle: "Completed Certifcation from SMIT for PWA Web App Development",
      image: require("./assets/images/pwaLogo.webp"),
      imageAlt: "PWA Logo",
      footerLink: [
        { name: "Certification", url: "" },
        {
          name: "Final Project",
          url: "https://pakistan-olx-1.firebaseapp.com/"
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Blogs Section

const blogSection = {
  title: "Blogs",
  subtitle:
    "With Love for Developing cool stuff, I love to write and teach others what I have learnt.",
  displayMediumBlogs: "true", // Set true to display fetched medium blogs instead of hardcoded ones
  blogs: [
    {
      url: "https://blog.usejournal.com/create-a-google-assistant-action-and-win-a-google-t-shirt-and-cloud-credits-4a8d86d76eae",
      title: "Win a Google Assistant Tshirt and $200 in Google Cloud Credits",
      description:
        "Do you want to win $200 and Google Assistant Tshirt by creating a Google Assistant Action in less then 30 min?"
    },
    {
      url: "https://medium.com/@saadpasta/why-react-is-the-best-5a97563f423e",
      title: "Why REACT is The Best?",
      description:
        "React is a JavaScript library for building User Interface. It is maintained by Facebook and a community of individual developers and companies."
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Talks Sections

const talkSection = {
  title: "TALKS",
  subtitle: emoji(
    "I LOVE TO SHARE MY LIMITED KNOWLEDGE AND GET A SPEAKER BADGE 😅"
  ),

  talks: [
    {
      title: "Build Actions For Google Assistant",
      subtitle: "Codelab at GDG DevFest Karachi 2019",
      slides_url: "https://bit.ly/saadpasta-slides",
      event_url: "https://www.facebook.com/events/2339906106275053/"
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "I LOVE TO TALK ABOUT MYSELF AND TECHNOLOGY",

  // Please Provide with Your Podcast embeded Link
  podcast: [
    "https://anchor.fm/codevcast/embed/episodes/DevStory---Saad-Pasta-from-Karachi--Pakistan-e9givv/a-a15itvo"
  ],
  display: true // Set false to hide this section, defaults to true
};

// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",

  // Please Provide with Your Podcast embeded Link
  display: true // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle:
    "Discuss a project or just want to say hi? My Inbox is open for all.",
  number: "+234 7026792904",
  email_address: "oluwafemioluwaseun421@gmail.com"
};

// Twitter Section

const twitterDetails = {
  userName: "twitter", //Replace "twitter" with your twitter username without @
  display: false // Set true to display this section, defaults to false
};

const isHireable = false; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
