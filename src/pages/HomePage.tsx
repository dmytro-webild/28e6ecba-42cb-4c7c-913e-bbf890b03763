import HeroShapeSplit from "@/components/sections/hero/HeroShapeSplit";
import AboutStatementBand from "@/components/sections/about/AboutStatementBand";
import ServicesGhostList from "@/components/sections/features/ServicesGhostList";
import GalleryWordPanels from "@/components/sections/gallery/GalleryWordPanels";
import TestimonialPortraitQuote from "@/components/sections/testimonial/TestimonialPortraitQuote";
import FaqHairlineIndex from "@/components/sections/faq/FaqHairlineIndex";
import ContactUnderlineForm from "@/components/sections/contact/ContactUnderlineForm";
import ModelStage from "@/components/kit/ModelStage";
import LoaderWordmarkHandoff from "@/components/loaders/LoaderWordmarkHandoff";

export default function HomePage() {
  return (
    <>
      <ModelStage
        shape="arcs"
        fixed={{
          sm: {
            y: 0.8,
            scale: 0.7
          },
          scroll: {
            rotate: 540,
            tilt: 14,
            scale: 0.08,
            x: 0.05
          }
        }}
        dpr={{
          lg: 1.5,
          sm: 1.25
        }}
      />

      <LoaderWordmarkHandoff
        brand="Tier Coast Web Design"
      />

      <div id="hero" data-webild-section="HeroShapeSplit" data-webild-section-id="HeroShapeSplit-1" data-section="hero" className="relative z-[45]">
        <HeroShapeSplit
          tag="Premier Agency"
          title="Websites built to scale business coast to coast"
          description="Custom 3D motion and fast code to build web experiences that convert visitors into customers."
          primaryButton={{
            text: "Start your project",
            href: "#contact"
          }}
          secondaryButton={{
            text: "View our work",
            href: "#services"
          }}
          scrollLabel="Scroll to discover"
          introDelay={1.7}
        />
      </div>

      <div id="about" data-webild-section="AboutStatementBand" data-webild-section-id="AboutStatementBand-1" data-section="about" className="relative z-[45]">
        <AboutStatementBand
          tag="01 / ARCHITECTURE"
          title="High-end motion engineered for speed"
          description="We build bespoke digital platforms where fluid motion meets clean architecture. Every interaction holds attention without slowing load times."
          button={{
            text: "Work with us",
            href: "#contact"
          }}
          visionTag="02 / FOCUS"
          items={[
            {
              title: "MOTION"
            },
            {
              title: "PRECISION"
            },
            {
              title: "SPEED"
            }
          ]}
          line="✦ Code meets seamless motion."
        />
      </div>

      <div id="services" data-webild-section="ServicesGhostList" data-webild-section-id="ServicesGhostList-1" data-section="services" className="relative z-[45]">
        <ServicesGhostList
          tag="Capabilities"
          items={[
            {
              title: "Web Development",
              description: "Clean, scalable custom code built to load in under three seconds on all devices."
            },
            {
              title: "UI/UX Design",
              description: "Rich 3D graphics, subtle micro-interactions, and intuitive visual hierarchies."
            },
            {
              title: "SEO & Growth",
              description: "Technical search foundation and conversion optimization engineered to drive leads."
            },
            {
              title: "Motion & Animation",
              description: "Smooth high-end 3D movement and realistic lighting built for interactive web browsers."
            },
            {
              title: "Custom Engineering",
              description: "Scalable full-stack architecture tailored specifically to your growth objectives.",
              button: {
                text: "Get started",
                href: "#contact"
              }
            }
          ]}
          description="Custom technical solutions focused on aesthetic depth and performance."
        />
      </div>

      <div id="gallery" data-webild-section="GalleryWordPanels" data-webild-section-id="GalleryWordPanels-1" data-section="gallery" className="relative z-[45]" data-scene>
        <GalleryWordPanels
          label="04 / Selected Work"
          title="Featured web engineering projects."
          items={[
            {
              title: "Aura",
              category: "Fintech Web App",
              description: "High-speed interactive dashboard with real-time analytics and 3D data visualization for modern finance.",
              imageSrc: "https://img.b2bpic.net/free-photo/medium-shot-woman-working-office-travel-agency_23-2150433365.jpg",
              imageAlt: "Medium shot woman working in the office of a travel agency"
            },
            {
              title: "Nexus",
              category: "SaaS Platform",
              description: "Custom enterprise web platform built for seamless team workflow and interactive data management.",
              imageSrc: "https://img.b2bpic.net/free-photo/monitor-showing-ai-virtual-assistant-producing-clips_482257-112677.jpg",
              imageAlt: "Monitor showing AI virtual assistant producing clips"
            },
            {
              title: "Vortex",
              category: "E-Commerce Platform",
              description: "Immersive web storefront with 3D product previews and ultra-fast page transitions.",
              imageSrc: "https://img.b2bpic.net/free-photo/group-friends-planning-trip-cafe_23-2148952346.jpg",
              imageAlt: "Group of friends planning a trip in a cafe"
            },
            {
              title: "Apex",
              category: "Corporate Web Portal",
              description: "Scalable web solution featuring rich micro-animations and smooth multi-device performance.",
              imageSrc: "https://img.b2bpic.net/free-photo/office-worker-setting-project-reminders_482257-119416.jpg",
              imageAlt: "Office worker setting project reminders"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPortraitQuote" data-webild-section-id="TestimonialPortraitQuote-1" data-section="testimonial" className="relative z-[45]">
        <TestimonialPortraitQuote
          label="Client feedback"
          title="Trusted by innovative teams"
          items={[
            {
              quote: "Tier Coast transformed our digital presence. The 3D animation quality is unmatched, and the team delivered our custom project ahead of schedule.",
              name: "Rachel Hughes",
              role: "Founder, TechScale",
              imageSrc: "https://img.b2bpic.net/free-photo/brunette-businesswoman-posing_23-2148142801.jpg",
              imageAlt: "Brunette businesswoman posing"
            },
            {
              quote: "The smooth interactions and 3D rendering gave our launch the high-end aesthetic we needed. Client engagement rose noticeably within weeks.",
              name: "Kevin Foster",
              role: "Product Lead, Apex",
              imageSrc: "https://img.b2bpic.net/free-photo/young-dark-haired-man-glasses-is-standing-near-whiteboard-office-he-wears-blue-shirt-dark-jacket-he-is-smiling-showing-sign-camera_197531-553.jpg",
              imageAlt: "Young dark-haired man in glasses is standing near whiteboard in office. He wears blue shirt and dark jacket. He is smiling and showing a sign  to the camera."
            },
            {
              quote: "Engineering precision from start to finish. Their custom web design team brought our complex layout to life without compromising site speed.",
              name: "Hannah Webb",
              role: "CMO, Horizon Media",
              imageSrc: "https://img.b2bpic.net/free-photo/businesswoman-office-engages-communication-virtual-presentation-talking_482257-133582.jpg",
              imageAlt: "Businesswoman in the office engages in communication during virtual presentation talking to"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqHairlineIndex" data-webild-section-id="FaqHairlineIndex-1" data-section="faq" className="relative z-[45]">
        <FaqHairlineIndex
          tag="06 / FAQ"
          title="Before we begin"
          items={[
            {
              title: "What is the turnaround time?",
              description: "Typical projects take 4 to 6 weeks depending on custom motion features and overall scope."
            },
            {
              title: "Do you offer maintenance?",
              description: "Yes, we provide ongoing site care, security updates, and performance optimization post-launch."
            },
            {
              title: "How do we get started?",
              description: "Send us a note via our contact form to schedule an initial discovery call with our technical lead."
            },
            {
              title: "Who works on our website?",
              description: "You will collaborate directly with a senior web designer, motion engineer, and technical lead throughout."
            },
            {
              title: "Do you build custom 3D motion?",
              description: "Yes, we build lightweight 3D graphics and smooth motion tailored specifically to modern browser speeds."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactUnderlineForm" data-webild-section-id="ContactUnderlineForm-1" data-section="contact" className="relative z-[45]">
        <ContactUnderlineForm
          title="Book a discovery consultation"
          fields={[
            {
              name: "name",
              label: "Your name",
              placeholder: "Your full name",
              required: true
            },
            {
              name: "email",
              label: "Your email",
              type: "email",
              placeholder: "hello@tiercoast.com",
              required: true
            },
            {
              name: "company",
              label: "Company name",
              placeholder: "Your company or site"
            },
            {
              name: "message",
              label: "Project goals",
              type: "textarea",
              placeholder: "Tell us about your web design goals",
              required: true
            }
          ]}
          servicesLabel="Project type"
          services={[
            "Web Design",
            "3D Motion",
            "Web Animation",
            "Rebrand",
            "Other"
          ]}
          button={{
            text: "Get in touch"
          }}
          successText="Thank you, message sent."
          sendingText="Sending..."
          errorText="Error sending message. Try again."
        />
      </div>
    </>
  );
}
