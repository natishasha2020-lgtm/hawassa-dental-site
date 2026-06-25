import {
  Activity,
  Sparkles,
  Smile,
  Syringe,
  Baby,
  ShieldCheck,
} from "lucide-react";
import React from "react";

export interface Treatment {
  name: string;
  description: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface ServiceData {
  slug: string;
  title: string;
  tagline: string;
  icon: React.ElementType;
  heroDescription: string;
  whatIsIt: string;
  image: string;
  treatments: Treatment[];
  benefits: string[];
  faqs: FAQ[];
}

export const SERVICES: ServiceData[] = [
  {
    slug: "general-dentistry",
    title: "General Dentistry",
    tagline: "Preventive care for lifelong oral health",
    icon: Activity,
    heroDescription:
      "Routine check-ups, fillings, and preventive care to maintain optimal oral health.",
    whatIsIt:
      "General dentistry forms the foundation of excellent oral health. Our general dentistry services focus on preventing, diagnosing, and treating a wide range of dental conditions. Whether you need a routine examination, professional cleaning, or a filling, our expert clinicians deliver precise and comfortable care every visit.",
    image: "/hero-dentist.png",
    treatments: [
      {
        name: "Comprehensive Dental Examination",
        description:
          "A thorough assessment of your teeth, gums, and oral tissues to detect any concerns early.",
      },
      {
        name: "Professional Teeth Cleaning",
        description:
          "Removal of plaque and tartar build-up that cannot be reached by regular brushing and flossing.",
      },
      {
        name: "Tooth-Coloured Fillings",
        description:
          "Natural-looking composite resin fillings that restore decayed teeth to full function.",
      },
      {
        name: "Root Canal Treatment",
        description:
          "Saving severely infected teeth by removing infected pulp tissue and sealing the canal.",
      },
      {
        name: "Tooth Extractions",
        description:
          "Gentle removal of damaged or impacted teeth when preservation is not possible.",
      },
      {
        name: "Gum Disease Treatment",
        description:
          "Deep cleaning and periodontal therapy to treat and manage gum disease at all stages.",
      },
    ],
    benefits: [
      "Early detection of cavities, gum disease, and oral cancer",
      "Prevention of costly and complex treatments down the line",
      "Personalised oral hygiene advice tailored to you",
      "Pain-free check-ups using gentle, modern techniques",
    ],
    faqs: [
      {
        question: "How often should I visit for a check-up?",
        answer:
          "We recommend a check-up and clean every six months for most patients. However, patients with gum disease or a history of dental issues may benefit from more frequent visits.",
      },
      {
        question: "Are dental X-rays safe?",
        answer:
          "Yes. Modern digital X-rays use a very small fraction of the radiation of traditional film X-rays and are considered very safe. We only take X-rays when clinically necessary.",
      },
      {
        question: "What if I have dental anxiety?",
        answer:
          "We understand that visiting the dentist can feel daunting. Our team is trained in anxiety management techniques and we offer a calm, reassuring environment to help you feel at ease.",
      },
      {
        question: "Does a cleaning hurt?",
        answer:
          "Professional cleaning is generally painless. If you have sensitive gums, you may feel mild discomfort, which we can manage with topical numbing gel if needed.",
      },
    ],
  },
  {
    slug: "cosmetic-dentistry",
    title: "Cosmetic Dentistry",
    tagline: "Transform your smile with confidence",
    icon: Sparkles,
    heroDescription:
      "Teeth whitening, veneers, and complete smile makeovers tailored to you.",
    whatIsIt:
      "Cosmetic dentistry blends artistry and science to create beautiful, natural-looking smiles. Whether you want to brighten discoloured teeth, correct chips and gaps, or completely redesign your smile, our cosmetic specialists craft results that complement your unique facial features and personality.",
    image: "/clinic-interior.png",
    treatments: [
      {
        name: "Professional Teeth Whitening",
        description:
          "In-clinic and take-home whitening systems that brighten your smile by several shades safely.",
      },
      {
        name: "Porcelain Veneers",
        description:
          "Ultra-thin porcelain shells bonded to the front of teeth to correct shape, colour, and alignment.",
      },
      {
        name: "Composite Bonding",
        description:
          "Tooth-coloured resin applied directly to teeth to repair chips, cracks, and minor gaps.",
      },
      {
        name: "Smile Makeover",
        description:
          "A fully customised treatment plan combining multiple procedures for a complete transformation.",
      },
      {
        name: "Gum Contouring",
        description:
          "Reshaping of uneven or excessive gum tissue to improve the proportions of your smile.",
      },
      {
        name: "Tooth Reshaping",
        description:
          "Subtle enamel sculpting to correct minor imperfections and create a harmonious smile.",
      },
    ],
    benefits: [
      "Dramatically improved confidence and self-esteem",
      "Natural-looking results that enhance your features",
      "Long-lasting treatments with proper care",
      "Personalised smile design using digital previews",
    ],
    faqs: [
      {
        question: "How long do veneers last?",
        answer:
          "With proper care, porcelain veneers can last 10–15 years or more. Avoiding habits like nail-biting or using teeth as tools will extend their lifespan.",
      },
      {
        question: "Is teeth whitening safe for my enamel?",
        answer:
          "Yes. When performed or supervised by a dentist, whitening is safe and effective. We conduct a thorough examination before recommending a whitening system.",
      },
      {
        question: "Can I see a preview of my new smile before treatment?",
        answer:
          "Absolutely. We offer digital smile design consultations where you can preview expected results before any treatment begins.",
      },
      {
        question: "How many appointments does a smile makeover take?",
        answer:
          "It varies depending on the procedures involved. A full makeover can range from 2–6 appointments spread over a few weeks. We provide a full treatment timeline at your consultation.",
      },
    ],
  },
  {
    slug: "orthodontics",
    title: "Orthodontics",
    tagline: "Straighter teeth, at any age",
    icon: Smile,
    heroDescription:
      "Modern braces and clear aligners for perfectly straight teeth at any age.",
    whatIsIt:
      "Orthodontics is the specialty focused on correcting misaligned teeth and jaw relationships. Straighter teeth are not just more attractive — they are easier to clean and less prone to wear and decay. Our orthodontic specialists use the latest fixed braces and clear aligner technology to achieve outstanding results for children, teenagers, and adults.",
    image: "/hero-dentist.png",
    treatments: [
      {
        name: "Clear Aligners (Invisalign)",
        description:
          "Nearly invisible removable aligners that gradually shift teeth into position with no metal brackets.",
      },
      {
        name: "Traditional Metal Braces",
        description:
          "Time-tested fixed braces that effectively treat even complex tooth and bite problems.",
      },
      {
        name: "Ceramic Braces",
        description:
          "Tooth-coloured brackets that blend with your smile for a more discreet fixed brace option.",
      },
      {
        name: "Retainers",
        description:
          "Custom-made removable or fixed retainers to hold your teeth in their new positions after treatment.",
      },
      {
        name: "Early Interceptive Orthodontics",
        description:
          "Targeted treatment for children to guide jaw growth and prevent more complex issues later.",
      },
      {
        name: "Bite Correction",
        description:
          "Treatment for overbites, underbites, crossbites, and open bites affecting function and aesthetics.",
      },
    ],
    benefits: [
      "Improved confidence with a straighter, aligned smile",
      "Better oral hygiene — aligned teeth are easier to clean",
      "Reduced risk of wear, fractures, and jaw pain",
      "Discreet treatment options available for adults",
    ],
    faqs: [
      {
        question: "Am I too old for orthodontic treatment?",
        answer:
          "Not at all. We treat patients of all ages. Adult orthodontics is increasingly popular, and clear aligners in particular are well-suited to professional lifestyles.",
      },
      {
        question: "How long does orthodontic treatment take?",
        answer:
          "Treatment duration varies from 6 months to 2.5 years depending on the complexity. We provide an accurate timeline after your initial assessment.",
      },
      {
        question: "Do braces hurt?",
        answer:
          "You may experience mild soreness for a few days after each adjustment. This is normal and subsides quickly. Over-the-counter pain relief manages it well.",
      },
      {
        question: "Can I play sports with braces?",
        answer:
          "Yes. We recommend wearing a mouthguard during contact sports. If you choose clear aligners, you can simply remove them during activity.",
      },
    ],
  },
  {
    slug: "oral-surgery",
    title: "Oral Surgery",
    tagline: "Precision surgical care you can trust",
    icon: Syringe,
    heroDescription:
      "Expert extractions, wisdom teeth removal, and specialized surgical procedures.",
    whatIsIt:
      "Oral surgery encompasses a range of surgical procedures to treat conditions that cannot be addressed with routine dentistry. Our maxillofacial surgeons bring specialist training and advanced techniques to deliver safe, effective outcomes — whether you need a simple extraction or a more complex surgical intervention.",
    image: "/clinic-interior.png",
    treatments: [
      {
        name: "Wisdom Tooth Removal",
        description:
          "Surgical extraction of impacted or problematic wisdom teeth under local or general anaesthesia.",
      },
      {
        name: "Tooth Extractions",
        description:
          "Simple and surgical removal of severely damaged, decayed, or strategically compromised teeth.",
      },
      {
        name: "Dental Implant Placement",
        description:
          "Precision placement of titanium implant fixtures into the jawbone as a foundation for crowns.",
      },
      {
        name: "Bone Grafting",
        description:
          "Augmenting insufficient bone volume to support dental implants or improve jaw structure.",
      },
      {
        name: "Cyst and Lesion Removal",
        description:
          "Safe biopsy and removal of oral cysts, growths, and soft tissue lesions.",
      },
      {
        name: "Frenectomy",
        description:
          "Removal of restrictive frenum tissue that may cause speech issues or gap between front teeth.",
      },
    ],
    benefits: [
      "Specialist surgeon with advanced training and experience",
      "Performed under comfortable local or sedation anaesthesia",
      "Thorough post-operative care and follow-up",
      "Minimally invasive techniques for faster healing",
    ],
    faqs: [
      {
        question: "Will I be in pain during the procedure?",
        answer:
          "No. We ensure full anaesthesia before any surgical procedure begins. You may feel pressure and movement but not pain. Sedation options are available for anxious patients.",
      },
      {
        question: "How long is recovery after wisdom tooth removal?",
        answer:
          "Most patients recover within 3–5 days. Full tissue healing takes 2–4 weeks. We provide detailed aftercare instructions and are available if you have concerns.",
      },
      {
        question: "Can I eat normally after oral surgery?",
        answer:
          "We recommend soft foods for the first few days. We provide a full dietary guide as part of your post-operative instructions.",
      },
      {
        question: "What if I need a bone graft for implants?",
        answer:
          "Bone grafting is a well-established procedure. It typically adds 3–6 months to the overall implant timeline to allow the graft to integrate before implant placement.",
      },
    ],
  },
  {
    slug: "childrens-dentistry",
    title: "Children's Dentistry",
    tagline: "Gentle care for growing smiles",
    icon: Baby,
    heroDescription:
      "Gentle, child-friendly dental care building healthy habits from the very first tooth.",
    whatIsIt:
      "Children's dentistry — or paediatric dentistry — focuses on the dental health of infants, children, and adolescents. We create a warm, welcoming experience that eliminates fear and builds lifelong positive associations with dental visits. Starting dental care early is one of the best investments you can make in your child's long-term health.",
    image: "/hero-dentist.png",
    treatments: [
      {
        name: "First Dental Visit",
        description:
          "A gentle, fun introduction to the dental chair for infants and toddlers from their first tooth.",
      },
      {
        name: "Children's Check-up and Clean",
        description:
          "Age-appropriate examinations and professional cleaning adapted to make children feel safe.",
      },
      {
        name: "Fissure Sealants",
        description:
          "Protective coatings applied to the grooves of back teeth to prevent decay in high-risk areas.",
      },
      {
        name: "Fluoride Treatments",
        description:
          "Professional fluoride application to strengthen developing tooth enamel against cavities.",
      },
      {
        name: "Children's Fillings",
        description:
          "Tooth-coloured fillings for primary (baby) and permanent teeth, applied gently and painlessly.",
      },
      {
        name: "Orthodontic Screening",
        description:
          "Early assessment of jaw development and tooth alignment to guide interceptive treatment if needed.",
      },
    ],
    benefits: [
      "Positive early experiences reduce lifelong dental anxiety",
      "Prevention-first approach to minimise future treatment needs",
      "Child-friendly environment with gentle, patient clinicians",
      "Parental guidance on diet, brushing, and oral habits",
    ],
    faqs: [
      {
        question: "When should my child have their first dental visit?",
        answer:
          "We recommend a first visit within six months of the first tooth appearing, or by the child's first birthday — whichever comes first. Early visits allow us to guide parents on home care.",
      },
      {
        question: "Are baby teeth really that important?",
        answer:
          "Absolutely. Baby teeth hold space for permanent teeth, support speech development, and enable proper chewing. Untreated decay in baby teeth can affect underlying permanent teeth.",
      },
      {
        question: "How do I prepare my child for their first visit?",
        answer:
          "Read fun dental-themed books together, play 'dentist' at home, and speak positively about the visit. Avoid using words like 'pain' or 'needle'. Our team will do the rest.",
      },
      {
        question: "What if my child refuses to open their mouth?",
        answer:
          "This is completely normal. We have extensive experience with anxious children. We never force treatment — instead we build trust gradually over visits until the child feels comfortable.",
      },
    ],
  },
  {
    slug: "dental-implants",
    title: "Dental Implants",
    tagline: "Permanent teeth that look and feel natural",
    icon: ShieldCheck,
    heroDescription:
      "Permanent, natural-looking tooth replacements to restore your confident smile.",
    whatIsIt:
      "Dental implants are the gold standard for replacing missing teeth. A titanium fixture is surgically placed into the jawbone where it fuses over time, acting as an artificial tooth root. A crown, bridge, or denture is then attached on top — giving you teeth that look, feel, and function exactly like your natural ones. Implants can last a lifetime with proper care.",
    image: "/clinic-interior.png",
    treatments: [
      {
        name: "Single Tooth Implant",
        description:
          "Replacement of one missing tooth with a titanium implant and a natural-looking porcelain crown.",
      },
      {
        name: "Implant-Supported Bridge",
        description:
          "Two implants supporting a bridge to replace multiple consecutive missing teeth without dentures.",
      },
      {
        name: "All-on-4 Full Arch Implants",
        description:
          "A full arch of fixed teeth supported by just four strategically placed implants.",
      },
      {
        name: "Implant-Retained Dentures",
        description:
          "Snap-on dentures anchored by implants for superior stability compared to conventional dentures.",
      },
      {
        name: "Bone Grafting",
        description:
          "Rebuilding insufficient bone volume to create a solid foundation for successful implant placement.",
      },
      {
        name: "Sinus Lift",
        description:
          "Augmentation of the upper jaw sinus to create adequate bone height for upper implants.",
      },
    ],
    benefits: [
      "Permanently fixed — no removal or adhesives required",
      "Prevents jawbone loss that occurs after tooth loss",
      "Protects neighbouring teeth from shifting",
      "Natural appearance, feel, and bite function",
    ],
    faqs: [
      {
        question: "How long do dental implants last?",
        answer:
          "With good oral hygiene and regular check-ups, dental implants can last a lifetime. The crown on top may need replacement after 10–15 years depending on wear.",
      },
      {
        question: "Am I a suitable candidate for implants?",
        answer:
          "Most healthy adults with sufficient bone density are suitable. Smokers and patients with uncontrolled diabetes need careful assessment. We conduct a thorough consultation before recommending treatment.",
      },
      {
        question: "Is the implant surgery painful?",
        answer:
          "The procedure is performed under local anaesthesia, so you will not feel pain during placement. Post-operative discomfort is typically mild and managed with standard pain relief.",
      },
      {
        question: "How long does the whole implant process take?",
        answer:
          "From implant placement to final crown, the process typically takes 3–6 months to allow osseointegration (bone fusion). Cases requiring bone grafts may take longer.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceData | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
