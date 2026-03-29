"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FeatureCardOne from '@/components/sections/feature/FeatureCardOne';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import PricingCardTwo from '@/components/sections/pricing/PricingCardTwo';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="icon-arrow"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="small"
        sizing="mediumLargeSizeLargeTitles"
        background="grid"
        cardStyle="gradient-radial"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Facilities",
          id: "features",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="MBYC"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboard
      background={{
        variant: "gradient-bars",
      }}
      title="Experience Sailing in Mission Bay"
      description="Join San Diego's premier yacht club. Whether you are a seasoned sailor or new to the water, Mission Bay Yacht Club offers community, events, and world-class facilities."
      buttons={[
        {
          text: "Become a Member",
          href: "#membership",
        },
        {
          text: "View Events",
          href: "#events",
        },
      ]}
      imageSrc="https://pixabay.com/get/gebed2152306a3cad3ebefbe3c6e87b34c7ec4a215876afaea371f9b26389ee72e213f9ddb90854706f2cdb4bd1d458f3457c3cc8bcc3a55ba1ec8bc7809879ed_1280.jpg?_wi=1"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "https://pixabay.com/get/g87985b67b3bd9a720cacc8bd89b960262acfb7bc4211ee53fa5fe77b1578e919376cbf95509d1d6519ed17c84464205427b3c66313ea5d9c8986adffcea2ed3c_1280.jpg",
          alt: "Member 1",
        },
        {
          src: "https://pixabay.com/get/gd8232aad816c2de98cd18b12ba82b5b5c5fe5275803293acfc3da05f54f0c77f7f215a156ee731c710d51e6e56bfd2e463db21f6d7b9537b6bb5283c66684863_1280.jpg",
          alt: "Member 2",
        },
        {
          src: "https://pixabay.com/get/g770dc907ef4d35bd43727912b33385fa817bfa901820d39eefd50d931ab897bdb97ce4f9a53dda9d182025596795f33b541e11cbd40f3630876a3ba3b053d3b8_1280.jpg",
          alt: "Member 3",
        },
        {
          src: "https://pixabay.com/get/g824538c6c090ea423919e07444db4585d650404aa77fd34941bcb0d7cb03912680e6149c3ae8e8eb6af93ca5693ee525bf588fdbff887437d4596d782d011eba_1280.jpg",
          alt: "Member 4",
        },
        {
          src: "https://pixabay.com/get/g87985b67b3bd9a720cacc8bd89b960262acfb7bc4211ee53fa5fe77b1578e919376cbf95509d1d6519ed17c84464205427b3c66313ea5d9c8986adffcea2ed3c_1280.jpg",
          alt: "Member 5",
        },
      ]}
      marqueeItems={[
        {
          type: "text",
          text: "World-Class Marina",
        },
        {
          type: "text",
          text: "Award Winning Dining",
        },
        {
          type: "text",
          text: "Youth Sailing Programs",
        },
        {
          type: "text",
          text: "Active Social Calendar",
        },
        {
          type: "text",
          text: "San Diego Bay Sailing",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="default"
      useInvertedBackground={true}
      title="A Legacy of Sailing Excellence"
      description="For decades, Mission Bay Yacht Club has been the center of the local sailing community. We are dedicated to promoting safe boating, fostering competitive sailing, and providing a welcoming environment for families and enthusiasts alike."
      bulletPoints={[
        {
          title: "Social Community",
          description: "Weekly events and community gatherings.",
        },
        {
          title: "Sailing Programs",
          description: "Courses for all ages and skill levels.",
        },
        {
          title: "Prime Location",
          description: "Situated in the heart of beautiful Mission Bay.",
        },
      ]}
      imageSrc="https://pixabay.com/get/g05f902a0b6300c0b2fa76cfc88098e9a5b057b003c5e411038f841ace8091c4d95f0178235022f27b67cdaad418c2329061b29a842c3cdd0963d7ec3c3e7dabd_1280.jpg?_wi=1"
      mediaAnimation="blur-reveal"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      features={[
        {
          title: "Private Marina",
          description: "Secure docking for members with easy bay access.",
          imageSrc: "https://pixabay.com/get/g0824ad0326337a11e54ffa0bd9f9c07e1cea23a423ccf070a4fb0f5c40fe3b28e1f59aee4d5618953fee575135da092e5bd78b501fadc32e3bfff5cdbeabc4f7_1280.jpg?_wi=1",
        },
        {
          title: "Clubhouse Dining",
          description: "Enjoy drinks and meals with panoramic bay views.",
          imageSrc: "https://pixabay.com/get/g1f4d17e0e70d979da11869a4b51926e59218efa9dc567f7afa5a7e35e535458c5a90e5baab9ac514cf7319c3c6a166cfa549c1a9358a49c863ed103bf11aef9b_1280.jpg?_wi=1",
        },
        {
          title: "Youth Sailing",
          description: "Comprehensive training programs for the next generation.",
          imageSrc: "https://pixabay.com/get/gac320bef90b4293efabb30434fac95b421dcb0043575d371eddfe14ae87af050f82d5078b5d25b019116d868f67b12df50c7087b38e0cc24a27956b223f513e1_1280.jpg?_wi=1",
        },
      ]}
      title="World-Class Facilities"
      description="Everything you need to enjoy time on the water."
    />
  </div>

  <div id="membership" data-section="membership">
      <PricingCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      plans={[
        {
          id: "p1",
          badge: "Active",
          price: "$100/mo",
          subtitle: "Full access to all facilities.",
          features: [
            "Marina access",
            "Clubhouse perks",
            "Event entry",
          ],
          buttons: [
            {
              text: "Join Now",
            },
          ],
        },
        {
          id: "p2",
          badge: "Social",
          price: "$120/mo",
          subtitle: "For club social members.",
          features: [
            "Clubhouse access",
            "Dining discounts",
            "Social events",
          ],
          buttons: [
            {
              text: "Join Now",
            },
          ],
        },
        {
          id: "p3",
          badge: "Junior",
          price: "$130/mo",
          subtitle: "Under 21 sailing programs.",
          features: [
            "Youth classes",
            "Safe harbor access",
            "Junior regattas",
          ],
          buttons: [
            {
              text: "Join Now",
            },
          ],
        },
      ]}
      title="Membership Options"
      description="Choose the membership that fits your lifestyle."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Robert Miller",
          date: "2024",
          title: "Member",
          quote: "The best sailing community in San Diego!",
          tag: "Active",
          avatarSrc: "https://pixabay.com/get/g87985b67b3bd9a720cacc8bd89b960262acfb7bc4211ee53fa5fe77b1578e919376cbf95509d1d6519ed17c84464205427b3c66313ea5d9c8986adffcea2ed3c_1280.jpg",
          imageSrc: "https://pixabay.com/get/gebed2152306a3cad3ebefbe3c6e87b34c7ec4a215876afaea371f9b26389ee72e213f9ddb90854706f2cdb4bd1d458f3457c3cc8bcc3a55ba1ec8bc7809879ed_1280.jpg?_wi=2",
          imageAlt: "luxury sailing yacht ocean",
        },
        {
          id: "t2",
          name: "Susan Davis",
          date: "2023",
          title: "Member",
          quote: "I love the weekly social events and sunsets.",
          tag: "Social",
          avatarSrc: "https://pixabay.com/get/gd8232aad816c2de98cd18b12ba82b5b5c5fe5275803293acfc3da05f54f0c77f7f215a156ee731c710d51e6e56bfd2e463db21f6d7b9537b6bb5283c66684863_1280.jpg",
          imageSrc: "https://pixabay.com/get/g05f902a0b6300c0b2fa76cfc88098e9a5b057b003c5e411038f841ace8091c4d95f0178235022f27b67cdaad418c2329061b29a842c3cdd0963d7ec3c3e7dabd_1280.jpg?_wi=2",
          imageAlt: "yacht club clubhouse interior",
        },
        {
          id: "t3",
          name: "Alice Wong",
          date: "2024",
          title: "Member",
          quote: "Great programs for my kids to learn.",
          tag: "Active",
          avatarSrc: "https://pixabay.com/get/g770dc907ef4d35bd43727912b33385fa817bfa901820d39eefd50d931ab897bdb97ce4f9a53dda9d182025596795f33b541e11cbd40f3630876a3ba3b053d3b8_1280.jpg",
          imageSrc: "https://pixabay.com/get/g0824ad0326337a11e54ffa0bd9f9c07e1cea23a423ccf070a4fb0f5c40fe3b28e1f59aee4d5618953fee575135da092e5bd78b501fadc32e3bfff5cdbeabc4f7_1280.jpg?_wi=2",
          imageAlt: "yacht club private marina",
        },
        {
          id: "t4",
          name: "David Smith",
          date: "2023",
          title: "Member",
          quote: "Wonderful staff and facility maintenance.",
          tag: "Active",
          avatarSrc: "https://pixabay.com/get/g824538c6c090ea423919e07444db4585d650404aa77fd34941bcb0d7cb03912680e6149c3ae8e8eb6af93ca5693ee525bf588fdbff887437d4596d782d011eba_1280.jpg",
          imageSrc: "https://pixabay.com/get/g1f4d17e0e70d979da11869a4b51926e59218efa9dc567f7afa5a7e35e535458c5a90e5baab9ac514cf7319c3c6a166cfa549c1a9358a49c863ed103bf11aef9b_1280.jpg?_wi=2",
          imageAlt: "yacht club dining room",
        },
        {
          id: "t5",
          name: "James Bond",
          date: "2024",
          title: "Member",
          quote: "Unbeatable location and great atmosphere.",
          tag: "Active",
          avatarSrc: "https://pixabay.com/get/g87985b67b3bd9a720cacc8bd89b960262acfb7bc4211ee53fa5fe77b1578e919376cbf95509d1d6519ed17c84464205427b3c66313ea5d9c8986adffcea2ed3c_1280.jpg",
          imageSrc: "https://pixabay.com/get/gac320bef90b4293efabb30434fac95b421dcb0043575d371eddfe14ae87af050f82d5078b5d25b019116d868f67b12df50c7087b38e0cc24a27956b223f513e1_1280.jpg?_wi=2",
          imageAlt: "yacht club sailing school",
        },
      ]}
      title="What Our Members Say"
      description="Join a vibrant community of passionate sailors."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={true}
      background={{
        variant: "plain",
      }}
      tag="Contact Us"
      title="Get in Touch Today"
      description="Ready to set sail? Reach out to our team for membership inquiries or to visit the club."
      imageSrc="https://pixabay.com/get/g70e5df7343af5e38b4e8d56e08de1320bd03ac38de815cc22a87cb2b8a8f8107e9e9b86ff32f546c0268a4bf47edd170178669ab15c182be264ef953a183e712_1280.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="MBYC"
      copyrightText="© 2025 Mission Bay Yacht Club, San Diego"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
