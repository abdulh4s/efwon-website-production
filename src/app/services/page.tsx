
"use client";

import React, { useEffect, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";


type SubService = {
  title: string;
  description: string;
  solves: string;
  deliverables: string[];
};

type Service = {
  id: string;
  title: string;
  summary: string;
  introduction: string;
  image: string;
  imageAlt: string;
  subServices: SubService[];
};

const services: Service[] = [
  {
    id: "web-development",
    title: "Web & Application Development",
    summary:
      "Custom digital products, web applications, backend systems and application improvements.",
    introduction:
      "Businesses need digital systems that do more than simply look good. They need websites and applications that help people interact with services, manage information and complete important tasks. EF-WON develops and improves web-based solutions around specific business requirements, from customer-facing interfaces to the systems and APIs that support them.",
    image: "/images/services/web-application-development.webp",
    imageAlt: "Web application development and digital interface",
    subServices: [
      {
        title: "Custom Website Development",
        description:
          "Development of websites designed around a business's identity, services, audience and objectives. This includes creating structured pages, interactive elements and responsive layouts that work across different screen sizes.",
        solves:
          "Suitable for businesses that need a website tailored to their operations rather than a generic online presence.",
        deliverables: [
          "Custom website pages and layouts",
          "Responsive website implementation",
          "Interactive website features",
          "Website content structure",
        ],
      },
      {
        title: "Web Application Development",
        description:
          "Development of browser-based applications that allow users to perform tasks, access information and interact with business processes. The application is structured around the workflows and requirements it needs to support.",
        solves:
          "Useful when a business needs more than an informational website, such as a platform through which users can perform specific activities.",
        deliverables: [
          "Application interfaces",
          "User-facing functionality",
          "Application workflow implementation",
          "Integration with supporting services",
        ],
      },
      {
        title: "Frontend Development",
        description:
          "Building the visual and interactive part of a web application. This includes page layouts, navigation, forms, reusable interface elements and the interactions users experience when using the application.",
        solves:
          "For businesses that need an application interface developed, improved or connected to existing backend services.",
        deliverables: [
          "Responsive user interfaces",
          "Interactive components",
          "Forms and navigation",
          "Frontend integration with APIs",
        ],
      },
      {
        title: "Backend Development",
        description:
          "Development of the server-side functionality that supports an application. This can include application logic, data processing, business rules and communication between different parts of a system.",
        solves:
          "For applications that need reliable server-side functionality to support their user-facing features and business processes.",
        deliverables: [
          "Backend application functionality",
          "Business logic implementation",
          "Server-side data handling",
          "Application service integration",
        ],
      },
      {
        title: "API Development & Integration",
        description:
          "Creating and connecting application programming interfaces (APIs) so that different applications and services can exchange information. This can include connecting an application to an external platform or allowing another system to use its functionality.",
        solves:
          "Useful when business systems need to communicate, share information or use functionality provided by another service.",
        deliverables: [
          "API endpoints",
          "Third-party API integrations",
          "Data exchange implementation",
          "Integration testing",
        ],
      },
      {
        title: "Application Enhancement & Maintenance",
        description:
          "Improving existing applications through feature additions, interface changes, bug fixes and ongoing technical maintenance. Work is based on the current application's condition and the changes required.",
        solves:
          "For businesses that already have an application but need to improve its functionality, address problems or keep it maintained.",
        deliverables: [
          "New application features",
          "Bug investigation and fixes",
          "Interface and functionality improvements",
          "Application maintenance",
        ],
      },
    ],
  },
  {
    id: "website-ecommerce",
    title: "Website & E-commerce Solutions",
    summary:
      "Business websites, online stores, WordPress, WooCommerce and Shopify solutions.",
    introduction:
      "A business website should make it easy for people to understand what a business offers and take the next step. An online store should also make it straightforward for customers to discover products and place orders. EF-WON helps businesses establish, customise and maintain websites and e-commerce platforms that support their online operations.",
    image: "/images/services/website-ecommerce-solutions.webp",
    imageAlt: "Business website and online shopping experience",
    subServices: [
      {
        title: "Business Website Development",
        description:
          "Creating websites that present a business, its services, products and contact information in a clear and organised way. The structure and design are based on the business's identity and the information its visitors need.",
        solves:
          "For businesses that need a professional online presence or want to replace an outdated website.",
        deliverables: [
          "Business website pages",
          "Service and company information sections",
          "Contact and enquiry forms",
          "Responsive layouts",
        ],
      },
      {
        title: "WordPress Website Development",
        description:
          "Building and configuring WordPress websites for businesses that need a content management system to manage and update their website content.",
        solves:
          "Suitable for businesses that want to manage website pages and content without having to make every routine update through a developer.",
        deliverables: [
          "WordPress website setup",
          "Theme configuration and customisation",
          "Page and content structure",
          "Plugin configuration where appropriate",
        ],
      },
      {
        title: "WooCommerce Solutions",
        description:
          "Setting up and customising WooCommerce stores within WordPress. This includes configuring product catalogues, store pages and the core shopping experience.",
        solves:
          "For businesses that want to sell products online using a WordPress-based store.",
        deliverables: [
          "WooCommerce store setup",
          "Product catalogue configuration",
          "Store page customisation",
          "Shopping experience configuration",
        ],
      },
      {
        title: "Shopify Store Development",
        description:
          "Setting up and customising Shopify stores to help businesses present products and manage their online storefront through the Shopify platform.",
        solves:
          "For businesses that want a hosted e-commerce platform for their online sales operations.",
        deliverables: [
          "Shopify store configuration",
          "Theme customisation",
          "Product and collection organisation",
          "Storefront page setup",
        ],
      },
      {
        title: "Website Redesign & Customisation",
        description:
          "Improving the structure, appearance and functionality of an existing website. This may involve updating layouts, reorganising content, improving navigation or customising existing platform features.",
        solves:
          "For businesses whose websites no longer reflect their brand, services or current requirements.",
        deliverables: [
          "Website layout improvements",
          "Visual and content restructuring",
          "Existing theme customisation",
          "Website functionality updates",
        ],
      },
      {
        title: "Website Maintenance",
        description:
          "Maintaining an existing website through updates, troubleshooting, content changes and routine technical improvements.",
        solves:
          "For businesses that need help keeping their website functional, updated and aligned with their ongoing needs.",
        deliverables: [
          "Website updates",
          "Content and page changes",
          "Technical troubleshooting",
          "Routine maintenance support",
        ],
      },
    ],
  },
  {
    id: "cloud-devops",
    title: "Cloud Infrastructure & DevOps",
    summary:
      "Linux server administration, cloud setup, application deployment, Docker and databases.",
    introduction:
      "Websites and applications depend on the infrastructure behind them. Servers, databases, deployment processes and network configuration all contribute to how digital services operate. EF-WON provides infrastructure and deployment support to help businesses set up, operate and maintain the technical environments their applications require.",
    image: "/images/services/cloud-infrastructure-devops.webp",
    imageAlt: "Cloud infrastructure and server environment",
    subServices: [
      {
        title: "Linux Server Administration",
        description:
          "Configuration and administration of Linux-based server environments. This includes managing server services, users, software packages and essential operating-system settings.",
        solves:
          "For businesses running applications or websites on Linux servers that need configuration, administration or technical support.",
        deliverables: [
          "Linux server configuration",
          "Service and package management",
          "User and access configuration",
          "Server troubleshooting",
        ],
      },
      {
        title: "Cloud Infrastructure Setup",
        description:
          "Setting up cloud-based environments and the infrastructure components required to host business websites, applications and supporting services.",
        solves:
          "For businesses that need a cloud environment prepared for their website, application or digital service.",
        deliverables: [
          "Cloud environment configuration",
          "Hosting infrastructure setup",
          "Service configuration",
          "Infrastructure documentation",
        ],
      },
      {
        title: "Application Deployment",
        description:
          "Preparing and deploying applications to their hosting environments. This includes configuring the application environment and the services required for it to run.",
        solves:
          "For businesses that have an application ready to deploy or need an existing deployment configured or improved.",
        deliverables: [
          "Application deployment",
          "Environment configuration",
          "Application service setup",
          "Deployment troubleshooting",
        ],
      },
      {
        title: "Docker & Containerisation",
        description:
          "Using Docker to package applications and their dependencies into containers. Containerisation can make application environments more consistent across development, testing and deployment.",
        solves:
          "For projects that need a more consistent way to package and run applications and their supporting services.",
        deliverables: [
          "Docker configuration",
          "Container setup",
          "Application containerisation",
          "Container deployment support",
        ],
      },
      {
        title: "Database Setup & Administration",
        description:
          "Setting up and managing databases used by websites and applications. This includes database configuration, connection setup and troubleshooting.",
        solves:
          "For businesses whose applications need a database environment configured or an existing database maintained.",
        deliverables: [
          "Database setup and configuration",
          "Application database connectivity",
          "Database troubleshooting",
          "Routine database administration",
        ],
      },
      {
        title: "Infrastructure Maintenance & Troubleshooting",
        description:
          "Investigating and addressing infrastructure problems that affect hosted websites, applications and server-based services.",
        solves:
          "For businesses experiencing server, deployment or infrastructure issues that need technical investigation.",
        deliverables: [
          "Infrastructure issue investigation",
          "Service troubleshooting",
          "Configuration corrections",
          "Maintenance recommendations",
        ],
      },
    ],
  },
  {
    id: "ai-automation",
    title: "AI Integration & Automation",
    summary:
      "AI-powered features, chatbots, API integrations and intelligent workflow automation.",
    introduction:
      "Artificial intelligence can help businesses improve how they interact with customers, process information and handle repetitive tasks. EF-WON focuses on integrating existing AI services and automation tools into practical business workflows. The objective is to make useful technology part of everyday operations, not to build or train foundational AI models.",
    image: "/images/services/ai-integration-automation.webp",
    imageAlt: "Artificial intelligence and workflow automation",
    subServices: [
      {
        title: "AI API Integration",
        description:
          "Connecting applications and business systems to existing AI services through their APIs. This allows software to use capabilities such as text generation, classification and information extraction.",
        solves:
          "For businesses that want to incorporate AI capabilities into an existing application or digital workflow.",
        deliverables: [
          "AI service API integration",
          "Application-side integration logic",
          "Input and output handling",
          "Integration configuration",
        ],
      },
      {
        title: "AI-Powered Application Features",
        description:
          "Adding AI-assisted functionality to websites and applications. Features are designed around a specific task, such as helping users draft content or process submitted information.",
        solves:
          "For businesses that want to make an existing application more useful through carefully selected AI capabilities.",
        deliverables: [
          "AI-assisted application features",
          "User interface integration",
          "AI request and response handling",
          "Feature configuration",
        ],
      },
      {
        title: "Chatbot Integration",
        description:
          "Integrating chat-based experiences that help users interact with a business or access information. The chatbot's scope and behaviour depend on the selected platform, available information and business requirements.",
        solves:
          "For businesses that want an additional digital channel for answering routine questions or guiding users.",
        deliverables: [
          "Chatbot integration",
          "Conversation flow configuration",
          "Knowledge and content preparation",
          "Website or application integration",
        ],
      },
      {
        title: "Business Workflow Automation",
        description:
          "Connecting applications and automation tools to reduce repetitive manual steps in business processes. Workflows can be designed to move information between services or trigger actions based on defined conditions.",
        solves:
          "For businesses spending unnecessary time repeating routine tasks or transferring information between systems.",
        deliverables: [
          "Workflow mapping",
          "Automation configuration",
          "Application and service connections",
          "Workflow testing",
        ],
      },
      {
        title: "AI-Assisted Data Processing",
        description:
          "Using existing AI services to assist with tasks such as extracting information from text, organising unstructured content or classifying submitted information.",
        solves:
          "For businesses that handle large amounts of text or information and want to reduce some repetitive processing work.",
        deliverables: [
          "AI-assisted extraction workflows",
          "Information classification configuration",
          "Structured output handling",
          "Integration with existing processes",
        ],
      },
    ],
  },
  {
    id: "data-management",
    title: "Data Management & Processing",
    summary:
      "Data cleaning, transformation, extraction, migration, validation and spreadsheet automation.",
    introduction:
      "Business information is only useful when it is organised, consistent and accessible. Data may be spread across spreadsheets, files, exports and different systems, making it difficult to use reliably. EF-WON helps businesses process and organise their data so it can be understood, maintained and used more effectively.",
    image: "/images/services/data-management-processing.webp",
    imageAlt: "Business data management and spreadsheet processing",
    subServices: [
      {
        title: "Data Cleaning & Formatting",
        description:
          "Reviewing datasets to identify inconsistencies, duplicate entries, missing values and formatting problems, then applying agreed corrections and standardisation rules.",
        solves:
          "For businesses working with spreadsheets or datasets that contain inconsistent, duplicated or poorly formatted information.",
        deliverables: [
          "Cleaned datasets",
          "Standardised formats",
          "Duplicate identification",
          "Data quality observations",
        ],
      },
      {
        title: "Data Extraction",
        description:
          "Extracting required information from supplied files, structured sources and other agreed data sources, then organising it into a usable format.",
        solves:
          "For businesses that need specific information collected from existing documents, files or datasets.",
        deliverables: [
          "Extracted information",
          "Structured output files",
          "Field and column organisation",
          "Extraction validation",
        ],
      },
      {
        title: "Data Transformation",
        description:
          "Converting data from one structure or format into another to make it suitable for a particular business process, reporting requirement or application.",
        solves:
          "For businesses that need information reorganised or converted before it can be used in another system.",
        deliverables: [
          "Transformed datasets",
          "Column and field mapping",
          "Format conversion",
          "Transformation validation",
        ],
      },
      {
        title: "Data Migration",
        description:
          "Preparing and transferring data between agreed systems, files or platforms. The process includes mapping source information to the structure expected by the destination.",
        solves:
          "For businesses moving information from spreadsheets, older systems or existing platforms into another environment.",
        deliverables: [
          "Data mapping",
          "Migration preparation",
          "Data transfer",
          "Migration checks",
        ],
      },
      {
        title: "Data Validation",
        description:
          "Checking data against agreed rules and requirements to identify invalid entries, missing information and inconsistencies.",
        solves:
          "For businesses that need greater confidence in the accuracy and consistency of their datasets.",
        deliverables: [
          "Validation rules",
          "Data quality checks",
          "Exception reports",
          "Validation results",
        ],
      },
      {
        title: "Spreadsheet Automation",
        description:
          "Using spreadsheet functionality and scripts to reduce repetitive data tasks, improve consistency and simplify routine processing.",
        solves:
          "For businesses that repeatedly perform manual spreadsheet operations and want a more efficient process.",
        deliverables: [
          "Spreadsheet templates",
          "Automated processing workflows",
          "Formula and formatting improvements",
          "Data processing scripts where appropriate",
        ],
      },
    ],
  },
  {
    id: "graphic-branding",
    title: "Graphic Design & Branding",
    summary:
      "Logo design, brand identity, promotional graphics and visual communication materials.",
    introduction:
      "A business's visual identity influences how people recognise and understand it. Consistent branding helps communicate professionalism and makes business materials easier to identify. EF-WON creates visual assets that help businesses present themselves clearly across digital platforms and communication channels.",
    image: "/images/services/graphic-design-branding.webp",
    imageAlt: "Graphic design and visual brand identity",
    subServices: [
      {
        title: "Logo Design",
        description:
          "Designing visual marks that represent a business, product or organisation. The design process considers the brand name, identity, intended audience and the contexts in which the logo will be used.",
        solves:
          "For new businesses that need a logo or established businesses looking to improve an existing identity.",
        deliverables: [
          "Logo concepts",
          "Selected logo design",
          "Digital logo files",
          "Logo variations where required",
        ],
      },
      {
        title: "Brand Identity Design",
        description:
          "Developing a consistent visual direction for a brand, including colour choices, typography and supporting visual elements that work together across its materials.",
        solves:
          "For businesses that need a recognisable and consistent appearance across their digital and business communications.",
        deliverables: [
          "Brand colour palette",
          "Typography direction",
          "Visual identity elements",
          "Brand asset files",
        ],
      },
      {
        title: "Social Media Graphics",
        description:
          "Creating visual materials for social media communication, including promotional posts, announcements and other brand-aligned content.",
        solves:
          "For businesses that need consistent visuals to communicate with their audiences across social platforms.",
        deliverables: [
          "Social media post designs",
          "Promotional graphics",
          "Platform-ready image formats",
          "Reusable visual templates where required",
        ],
      },
      {
        title: "Promotional & Marketing Materials",
        description:
          "Designing graphics that support the presentation and promotion of products, services, offers and business activities.",
        solves:
          "For businesses that need visual materials for campaigns, promotions and customer communication.",
        deliverables: [
          "Promotional graphics",
          "Digital advertising creatives",
          "Product and service visuals",
          "Marketing design materials",
        ],
      },
      {
        title: "Business Documents & Visual Materials",
        description:
          "Designing selected business-facing materials that help organisations present information in a clear and consistent visual format.",
        solves:
          "For businesses that need professional-looking visual documents and supporting communication materials.",
        deliverables: [
          "Branded document layouts",
          "Presentation visuals",
          "Business communication materials",
          "Reusable design templates where required",
        ],
      },
    ],
  },
  {
    id: "email-communication",
    title: "Email Development & Communication",
    summary:
      "HTML email templates, newsletters, campaign setup and email automation.",
    introduction:
      "Email remains an important channel for business communication, customer engagement and marketing. Well-structured emails help businesses communicate information clearly across different email clients and devices. EF-WON develops email layouts and supports the setup of email communication workflows.",
    image: "/images/services/email-development-communication.webp",
    imageAlt: "Email design and digital communication",
    subServices: [
      {
        title: "HTML Email Development",
        description:
          "Developing HTML email templates for business communication and marketing. Email layouts require particular attention to compatibility and how content appears across different email clients.",
        solves:
          "For businesses that need professionally structured emails beyond plain-text messages.",
        deliverables: [
          "HTML email templates",
          "Responsive email layouts",
          "Email content structure",
          "Template testing",
        ],
      },
      {
        title: "Email Newsletter Design",
        description:
          "Creating structured newsletter layouts that help businesses share updates, announcements, information and other content with their subscribers.",
        solves:
          "For businesses that want a consistent format for regular email communication.",
        deliverables: [
          "Newsletter layouts",
          "Email content formatting",
          "Branded email templates",
          "Reusable newsletter designs",
        ],
      },
      {
        title: "Email Campaign Setup",
        description:
          "Preparing email campaigns within an agreed email marketing platform. This can include template configuration, campaign content setup and basic testing before sending.",
        solves:
          "For businesses that need help preparing and configuring email campaigns.",
        deliverables: [
          "Campaign configuration",
          "Email template setup",
          "Campaign content formatting",
          "Pre-send checks",
        ],
      },
      {
        title: "Email Automation",
        description:
          "Configuring automated email workflows based on defined events or conditions, such as a user joining a mailing list or completing an agreed action.",
        solves:
          "For businesses that want routine email communication to happen automatically rather than being sent manually each time.",
        deliverables: [
          "Email workflow configuration",
          "Trigger and condition setup",
          "Automated message templates",
          "Workflow testing",
        ],
      },
    ],
  },
  {
    id: "search-analytics",
    title: "Search Optimisation & Website Analytics",
    summary:
      "SEO, answer and generative search optimisation, analytics configuration and website performance analysis.",
    introduction:
      "A website needs to be discoverable, understandable and measurable. Search optimisation helps improve how website content is presented to search platforms, while analytics helps businesses understand how visitors interact with their websites. EF-WON supports website optimisation and measurement through appropriate configuration, analysis and improvements.",
    image: "/images/services/search-optimisation-analytics.webp",
    imageAlt: "Website analytics and search performance",
    subServices: [
      {
        title: "Search Engine Optimisation (SEO)",
        description:
          "Improving website content and technical elements to help search engines understand the pages and information a website provides. Work may include reviewing page structure, metadata, headings and other relevant optimisation elements.",
        solves:
          "For businesses that want their website content to be better structured and easier for search engines to interpret.",
        deliverables: [
          "Website SEO review",
          "Page title and metadata improvements",
          "Content structure recommendations",
          "Technical optimisation recommendations",
        ],
      },
      {
        title: "Answer Engine Optimisation (AEO)",
        description:
          "Structuring useful website information so that questions can be answered clearly and relevant content can be understood by answer-oriented search experiences.",
        solves:
          "For businesses that want their website content to address the questions their customers are likely to ask.",
        deliverables: [
          "Question-focused content review",
          "Content structure improvements",
          "Clear answer-oriented page content",
          "Relevant optimisation recommendations",
        ],
      },
      {
        title: "Generative Engine Optimisation (GEO)",
        description:
          "Reviewing and improving how website information is organised and presented for discovery in generative AI-powered search experiences. This focuses on clear, useful and well-structured information rather than guaranteeing inclusion in AI-generated responses.",
        solves:
          "For businesses interested in making their online information clearer and more accessible to emerging AI-powered discovery experiences.",
        deliverables: [
          "Website content review",
          "Information structure improvements",
          "Content clarity recommendations",
          "GEO-oriented optimisation guidance",
        ],
      },
      {
        title: "Website Analytics Setup",
        description:
          "Configuring appropriate website analytics tools so businesses can collect and review information about website visits and user interactions.",
        solves:
          "For businesses that need a clearer understanding of how people use their websites.",
        deliverables: [
          "Analytics tool configuration",
          "Tracking setup where supported",
          "Basic event configuration",
          "Analytics verification",
        ],
      },
      {
        title: "Website Performance Analysis",
        description:
          "Reviewing website performance and identifying areas that may affect loading experience, usability or technical operation.",
        solves:
          "For businesses that want to identify website performance issues and understand where improvements may be needed.",
        deliverables: [
          "Website performance review",
          "Identified performance issues",
          "Improvement recommendations",
          "Follow-up checks where agreed",
        ],
      },
    ],
  },
];

/* -------------------------------------------------------------------------- */
/* Animated accordion panel                                                   */
/* -------------------------------------------------------------------------- */

function AnimatedPanel({
  open,
  children,
  id,
}: {
  open: boolean;
  children: ReactNode;
  id: string;
}) {
  return (
    <div
      id={id}
      aria-hidden={!open}
      className={`grid transition-[grid-template-rows,opacity] duration-500 ease-in-out motion-reduce:transition-none ${
        open
          ? "grid-rows-[1fr] opacity-100"
          : "grid-rows-[0fr] opacity-0"
      }`}
    >
      <div className="min-h-0 overflow-hidden" inert={!open}>
        {children}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Accordion controls                                                         */
/* -------------------------------------------------------------------------- */

function Chevron({ open }: { open: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 text-xl transition-all duration-300 motion-reduce:transition-none ${
        open
          ? "rotate-45 border-blue-200 bg-blue-50 text-blue-700"
          : "text-slate-600 group-hover:border-blue-200 group-hover:text-blue-700"
      }`}
    >
      +
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/* Services page intro animation — local to this page                         */
/* -------------------------------------------------------------------------- */

function IntroReveal({
  children,
  direction = "left",
  delay = 0,
}: {
  children: ReactNode;
  direction?: "left" | "right";
  delay?: number;
}) {
  const elementRef = React.useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const motionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const updateMotionPreference = () => {
      const reduced = motionQuery.matches;
      setReducedMotion(reduced);

      if (reduced) {
        setVisible(true);
      }
    };

    updateMotionPreference();
    motionQuery.addEventListener("change", updateMotionPreference);

    if (motionQuery.matches) {
      return () => {
        motionQuery.removeEventListener("change", updateMotionPreference);
      };
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -24px 0px",
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      motionQuery.removeEventListener("change", updateMotionPreference);
    };
  }, []);

  const hiddenTransform =
    direction === "left"
      ? "translate3d(-28px, 0, 0)"
      : "translate3d(28px, 0, 0)";

  return (
    <div
      ref={elementRef}
      style={{
        opacity: reducedMotion || visible ? 1 : 0,
        transform:
          reducedMotion || visible
            ? "translate3d(0, 0, 0)"
            : hiddenTransform,
        transition: reducedMotion
          ? "none"
          : `opacity ${visible ? 700 : 400}ms ease ${
              visible ? delay : 0
            }ms, transform ${visible ? 700 : 400}ms cubic-bezier(0.22, 1, 0.36, 1) ${
              visible ? delay : 0
            }ms`,
      }}
    >
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Reversible scroll reveal — local to the Services page                      */
/* -------------------------------------------------------------------------- */

function ScrollReveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const elementRef = React.useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const motionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const updateMotionPreference = () => {
      const reduced = motionQuery.matches;
      setReducedMotion(reduced);

      if (reduced) {
        setVisible(true);
      }
    };

    updateMotionPreference();
    motionQuery.addEventListener("change", updateMotionPreference);

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -24px 0px",
      }
    );

    if (!motionQuery.matches) {
      observer.observe(element);
    }

    return () => {
      observer.disconnect();
      motionQuery.removeEventListener("change", updateMotionPreference);
    };
  }, []);

  return (
    <div
      ref={elementRef}
      className={className}
      style={{
        opacity: reducedMotion || visible ? 1 : 0,
        transform:
          reducedMotion || visible
            ? "translate3d(0, 0, 0)"
            : "translate3d(0, 20px, 0)",
        transition: reducedMotion
          ? "none"
          : `opacity ${visible ? 650 : 400}ms ease ${
              visible ? delay : 0
            }ms, transform ${visible ? 650 : 400}ms cubic-bezier(0.22, 1, 0.36, 1) ${
              visible ? delay : 0
            }ms`,
      }}
    >
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Service accordion                                                          */
/* -------------------------------------------------------------------------- */

function ServiceAccordion({
  service,
  open,
  onToggle,
  revealDelay,
}: {
  service: Service;
  open: boolean;
  onToggle: () => void;
  revealDelay: number;
}) {
  const [expandedSubServices, setExpandedSubServices] = useState<string[]>([]);

  function toggleSubService(title: string) {
    setExpandedSubServices((current) =>
      current.includes(title)
        ? current.filter((item) => item !== title)
        : [...current, title]
    );
  }

  return (
    <ScrollReveal delay={revealDelay}>
      <article
        id={service.id}
        className="scroll-mt-28 border-b border-slate-200"
      >
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={`${service.id}-content`}
          className="group flex w-full items-center gap-5 py-7 text-left sm:py-9"
        >
          <span className="min-w-0 flex-1">
            <span className="block text-lg font-semibold tracking-tight text-slate-900 transition-colors group-hover:text-blue-700 sm:text-2xl">
              {service.title}
            </span>
            <span className="mt-2 block max-w-3xl text-sm leading-6 text-slate-500 sm:text-base">
              {service.summary}
            </span>
          </span>

          <Chevron open={open} />
        </button>

        <AnimatedPanel id={`${service.id}-content`} open={open}>
          <div className="pb-10">
            <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:gap-12">
              <div className="flex flex-col justify-center">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-700">
                  About this service
                </p>
                <p className="mt-4 text-base leading-8 text-slate-600">
                  {service.introduction}
                </p>

                <Link
                  href={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
                >
                  Enquire about this service
                  <span aria-hidden="true">→</span>
                </Link>
              </div>

              <div className="relative min-h-[240px] overflow-hidden rounded-2xl bg-slate-100">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover transition-transform duration-700 hover:scale-[1.03] motion-reduce:transition-none"
                />
              </div>
            </div>

            <div className="mt-12">
              <div className="mb-6 max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-700">
                  Areas of expertise
                </p>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                  Explore what this service includes
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-500">
                  Each area below explains a specific solution and how it can
                  support your business.
                </p>
              </div>

              <div className="border-t border-slate-200">
                {service.subServices.map((subService, index) => {
                  const subOpen = expandedSubServices.includes(subService.title);
                  const subId = `${service.id}-sub-${index}`;

                  return (
                                          <div key={subService.title} className="border-b border-slate-200">
                        <button
                          type="button"
                          onClick={() => toggleSubService(subService.title)}
                          aria-expanded={subOpen}
                          aria-controls={`${subId}-content`}
                          className="group flex w-full items-center gap-4 py-5 text-left"
                        >
                          <span className="min-w-0 flex-1">
                            <span className="block text-base font-semibold text-slate-800 transition-colors group-hover:text-blue-700 sm:text-lg">
                              {subService.title}
                            </span>
                          </span>
                          <Chevron open={subOpen} />
                        </button>

                        <AnimatedPanel id={`${subId}-content`} open={subOpen}>
                          <div className="grid gap-6 pb-7 lg:grid-cols-[1fr_0.85fr]">
                            <div>
                              <p className="text-sm leading-7 text-slate-600">
                                {subService.description}
                              </p>

                              <div className="mt-5 rounded-xl bg-slate-50 p-5">
                                <h4 className="text-sm font-semibold text-slate-900">
                                  How this can help
                                </h4>
                                <p className="mt-2 text-sm leading-6 text-slate-600">
                                  {subService.solves}
                                </p>
                              </div>
                            </div>

                            <div className="rounded-xl border border-slate-200 p-5">
                              <h4 className="text-sm font-semibold text-slate-900">
                                Potential deliverables
                              </h4>
                              <ul className="mt-4 space-y-3">
                                {subService.deliverables.map((deliverable) => (
                                  <li
                                    key={deliverable}
                                    className="flex items-start gap-3 text-sm leading-6 text-slate-600"
                                  >
                                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                                    {deliverable}
                                  </li>
                                ))}
                              </ul>

                              <Link
                                href={`/contact?service=${encodeURIComponent(
                                  service.title
                                )}&subservice=${encodeURIComponent(subService.title)}`}
                                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 transition hover:text-blue-900"
                              >
                                Discuss this solution
                                <span aria-hidden="true">→</span>
                              </Link>
                            </div>
                          </div>
                        </AnimatedPanel>
                      </div>
                  );
                })}
              </div>
            </div>
          </div>
        </AnimatedPanel>
      </article>
    </ScrollReveal>
  );
}

/* -------------------------------------------------------------------------- */
/* Services page                                                              */
/* -------------------------------------------------------------------------- */

export default function ServicesPage() {
  const [expandedServices, setExpandedServices] = useState<string[]>([]);

  function toggleService(id: string) {
    setExpandedServices((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  }

  return (
    <>
      <SiteHeader />

      <main className="min-h-screen bg-white">
        {/* Intro — local left/right entrance animation */}
        <section className="mx-auto w-full max-w-7xl px-6 pb-12 pt-20 sm:px-8 sm:pb-16 sm:pt-28">
          <div className="grid items-start gap-10 md:grid-cols-[0.85fr_1.15fr] md:items-center md:gap-16">
            <IntroReveal direction="left">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-700">
                  What we do
                </p>

                <h1 className="mt-5 text-4xl font-semibold leading-[1.12] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
                  Digital solutions for the way your business works.
                </h1>
              </div>
            </IntroReveal>

            <IntroReveal direction="right" delay={150}>
              <div>
                <p className="text-base leading-8 text-slate-600 sm:text-lg">
                  Every business has different needs, challenges and goals.
                  EF-WON provides independent digital solutions across
                  development, infrastructure, automation, data, design and
                  online communication. Explore our services to understand
                  what each solution involves and how it could support your
                  business.
                </p>
              </div>
            </IntroReveal>
          </div>
        </section>

        <section className="mx-auto w-full max-w-7xl px-6 pb-24 sm:px-8">
          <IntroReveal direction="left">
            <div className="mb-5 flex flex-col gap-3 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-700">
                  Our capabilities
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                  Explore our services
                </h2>
              </div>

              <p className="max-w-md text-sm leading-6 text-slate-500">
                Expand any service to explore its specialist areas,
                explanations and potential deliverables.
              </p>
            </div>
          </IntroReveal>

          <div>
            {services.map((service, index) => (
              <ServiceAccordion
                key={service.id}
                service={service}
                open={expandedServices.includes(service.id)}
                onToggle={() => toggleService(service.id)}
                revealDelay={(index % 4) * 100}
              />
            ))}
          </div>

          <ScrollReveal>
            <div className="mt-20 grid gap-6 rounded-2xl bg-slate-950 px-7 py-10 text-white sm:px-10 sm:py-14 lg:grid-cols-[1fr_auto] lg:items-center">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-300">
                  Have something specific in mind?
                </p>
                <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                  Let&apos;s discuss what your business needs.
                </h2>
                <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">
                  If you have a project, a challenge or an idea you would
                  like to explore, get in touch and let&apos;s discuss a suitable
                  digital solution.
                </p>
              </div>

              <Link
                href="/contact"
                className="inline-flex w-fit items-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-blue-50"
              >
                Let&apos;s talk
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </ScrollReveal>
        </section>

        <SiteFooter />
      </main>
    </>
  );
}
