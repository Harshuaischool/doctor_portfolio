// Mock data for doctor portfolio prototype

export const doctorInfo = {
  name: "Dr. Sarah Mitchell",
  designation: "MD, FACP",
  specialty: "Internal Medicine & Primary Care",
  tagline: "Compassionate Care, Expert Medicine",
  heroImage: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d",
  aboutImage: "https://images.unsplash.com/photo-1612531385446-f7e6d131e1d0",
  email: "dr.mitchell@healthcare.com",
  phone: "+1 (555) 123-4567",
  address: "123 Medical Plaza, Suite 400, New York, NY 10001",
  yearsOfExperience: 15,
  patientsServed: "5000+",
  successRate: "98%"
};

export const aboutDoctor = {
  bio: "Dr. Sarah Mitchell is a board-certified internal medicine physician with over 15 years of experience providing comprehensive primary care to adults. She is dedicated to building long-term relationships with her patients and providing personalized, evidence-based care.",
  philosophy: "I believe in treating the whole person, not just the symptoms. My approach combines the latest medical advances with compassionate, patient-centered care to help you achieve optimal health and wellness.",
  highlights: [
    "Board Certified in Internal Medicine",
    "15+ years of clinical experience",
    "Recognized for patient satisfaction excellence",
    "Active member of American College of Physicians"
  ]
};

export const specialties = [
  {
    id: 1,
    title: "Preventive Care",
    description: "Comprehensive health screenings, immunizations, and wellness programs",
    icon: "Shield"
  },
  {
    id: 2,
    title: "Chronic Disease Management",
    description: "Expert care for diabetes, hypertension, heart disease, and more",
    icon: "Heart"
  },
  {
    id: 3,
    title: "Women's Health",
    description: "Comprehensive care for women's unique health needs",
    icon: "User"
  },
  {
    id: 4,
    title: "Geriatric Care",
    description: "Specialized care for older adults and age-related conditions",
    icon: "Users"
  }
];

export const services = [
  {
    id: 1,
    title: "Annual Physical Examinations",
    description: "Comprehensive health assessments and preventive care planning",
    image: "https://images.unsplash.com/photo-1739285388427-d6f85d12a8fc"
  },
  {
    id: 2,
    title: "Chronic Disease Management",
    description: "Ongoing care and monitoring for long-term health conditions",
    image: "https://images.pexels.com/photos/4226119/pexels-photo-4226119.jpeg"
  },
  {
    id: 3,
    title: "Diagnostic Services",
    description: "In-office testing and diagnostic procedures",
    image: "https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg"
  },
  {
    id: 4,
    title: "Health Counseling",
    description: "Nutrition, lifestyle, and wellness guidance",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f"
  }
];

export const experience = [
  {
    id: 1,
    year: "2010 - Present",
    title: "Attending Physician",
    organization: "New York Medical Center",
    description: "Primary care physician providing comprehensive internal medicine services"
  },
  {
    id: 2,
    year: "2007 - 2010",
    title: "Chief Resident",
    organization: "Johns Hopkins Hospital",
    description: "Led resident education and patient care initiatives"
  },
  {
    id: 3,
    year: "2004 - 2007",
    title: "Internal Medicine Residency",
    organization: "Johns Hopkins Hospital",
    description: "Completed three-year residency program in internal medicine"
  },
  {
    id: 4,
    year: "2000 - 2004",
    title: "Medical Degree",
    organization: "Harvard Medical School",
    description: "Doctor of Medicine (MD) with honors"
  }
];

export const certifications = [
  {
    id: 1,
    title: "Board Certification",
    organization: "American Board of Internal Medicine",
    year: "2007"
  },
  {
    id: 2,
    title: "Fellow, American College of Physicians",
    organization: "American College of Physicians",
    year: "2012"
  },
  {
    id: 3,
    title: "Advanced Cardiac Life Support",
    organization: "American Heart Association",
    year: "2023"
  },
  {
    id: 4,
    title: "Medical License",
    organization: "New York State Medical Board",
    year: "2007 - Present"
  }
];

export const testimonials = [
  {
    id: 1,
    name: "Robert Johnson",
    rating: 5,
    text: "Dr. Mitchell is an exceptional physician. She takes the time to listen and truly cares about her patients. I've been under her care for 5 years and couldn't be happier.",
    date: "January 2024"
  },
  {
    id: 2,
    name: "Emily Williams",
    rating: 5,
    text: "The best doctor I've ever had! She's thorough, knowledgeable, and makes you feel comfortable. Highly recommend Dr. Mitchell to anyone looking for excellent primary care.",
    date: "December 2023"
  },
  {
    id: 3,
    name: "Michael Chen",
    rating: 5,
    text: "Dr. Mitchell helped me manage my diabetes effectively. Her comprehensive approach and constant support have improved my quality of life significantly.",
    date: "November 2023"
  },
  {
    id: 4,
    name: "Lisa Anderson",
    rating: 5,
    text: "Professional, caring, and always available when I need her. Dr. Mitchell goes above and beyond for her patients. I'm grateful to have her as my physician.",
    date: "October 2023"
  }
];

export const publications = [
  {
    id: 1,
    title: "Advances in Chronic Disease Management: A Patient-Centered Approach",
    journal: "Journal of Internal Medicine",
    year: "2023",
    authors: "Mitchell, S., Johnson, R., et al."
  },
  {
    id: 2,
    title: "Preventive Care Strategies for Aging Populations",
    journal: "American Medical Journal",
    year: "2022",
    authors: "Mitchell, S., Williams, K."
  },
  {
    id: 3,
    title: "The Role of Primary Care in Managing Cardiovascular Risk",
    journal: "Cardiology Today",
    year: "2021",
    authors: "Mitchell, S., et al."
  },
  {
    id: 4,
    title: "Patient Education and Health Outcomes in Primary Care",
    journal: "Primary Care Medicine",
    year: "2020",
    authors: "Mitchell, S., Davis, M."
  }
];

export const gallery = [
  {
    id: 1,
    image: "https://images.pexels.com/photos/35260725/pexels-photo-35260725.jpeg",
    title: "Modern Clinic Facility",
    category: "Facility"
  },
  {
    id: 2,
    image: "https://images.pexels.com/photos/236380/pexels-photo-236380.jpeg",
    title: "Patient Care Room",
    category: "Facility"
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1739285388427-d6f85d12a8fc",
    title: "Patient Consultation",
    category: "Services"
  },
  {
    id: 4,
    image: "https://images.pexels.com/photos/4226119/pexels-photo-4226119.jpeg",
    title: "Diagnostic Services",
    category: "Services"
  },
  {
    id: 5,
    image: "https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg",
    title: "Healthcare Team",
    category: "Team"
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f",
    title: "Medical Professional",
    category: "Team"
  }
];