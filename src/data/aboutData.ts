export interface TimelineItem {
  year: number;
  title: string;
  description: string;
  image: string;
  learnMore: string;
}
export interface TeamMember {
  id: number;
  name: string;
  position: string;
  image: string;
  bio: string;
}
export interface SustainabilityMetric {
  id: string;
  title: string;
  icon: string;
  value: string;
  description: string;
  details: string[];
}
export const timelineData: TimelineItem[] = [{
  year: 1985,
  title: 'Founded by the Perera family',
  description: 'OceanOne Resort was established by the visionary Perera family, who transformed a small beachfront property into a boutique resort that quickly gained popularity for its exceptional service and stunning location.',
  image: '/images/perera.jpg',
  learnMore: "The Perera family had a dream to create a resort that would showcase the natural beauty of Sri Lanka while providing world-class hospitality. Starting with just 10 rooms and a small restaurant, they built the foundation of what would become one of Sri Lanka's most beloved resorts. Their commitment to personal service and authentic experiences set a standard that continues to guide us today."
}, {
  year: 2004,
  title: 'Survived tsunami, rebuilt stronger',
  description: "When the devastating Indian Ocean tsunami hit Sri Lanka's shores, OceanOne suffered significant damage. However, the resilient spirit of our team and community led to a remarkable rebuilding effort that made the resort even more beautiful and secure.",
  image: 'https://images.unsplash.com/photo-1718802357312-854b77ba09fa?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1074',
  learnMore: "The 2004 tsunami was a defining moment in our history. While many coastal properties were completely destroyed, our main building remained standing. In the aftermath, we didn't just rebuild—we reimagined. Working with coastal engineers and environmental experts, we implemented innovative design elements to protect against future natural disasters. We also established the OceanOne Community Fund to support our staff and local families affected by the disaster, many of whom continue to work with us today."
}, {
  year: 2015,
  title: 'Major renovation, added spa',
  description: 'To celebrate our 30th anniversary, we completed a comprehensive renovation that elevated every aspect of the guest experience, including the addition of our award-winning Serenity Spa that features traditional Sri Lankan wellness treatments.',
  image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
  learnMore: 'Our 2015 renovation was led by renowned Sri Lankan architect Palinda Kannangara, who seamlessly blended traditional island aesthetics with contemporary luxury. The centerpiece of this transformation was our 10,000 square foot Serenity Spa, featuring seven treatment pavilions overlooking the Indian Ocean. We partnered with local Ayurvedic practitioners to develop signature treatments using indigenous herbs and techniques. The renovation also included an expansion of our culinary offerings, with the addition of our fine dining restaurant, Spice Route, which showcases the diverse flavors of Sri Lankan cuisine.'
}, {
  year: 2023,
  title: 'Sustainability certification achieved',
  description: 'After years of dedicated effort, OceanOne achieved the prestigious EarthCheck Platinum Certification, recognizing our comprehensive commitment to sustainable operations and positive community impact.',
  image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1174&q=80',
  learnMore: 'Our sustainability journey culminated in achieving EarthCheck Platinum Certification, placing us among the top 1% of sustainable tourism operations worldwide. This recognition reflects our holistic approach to environmental stewardship, including our solar power installation that provides 60% of our energy needs, our water recycling system that reduces consumption by 40%, and our zero-waste initiative that diverts 95% of waste from landfills. Beyond environmental efforts, our sustainability commitment extends to our community partnerships, including our vocational training program that has provided hospitality career pathways to over 200 local youth.'
}];
export const teamData = {
  founder: {
    name: 'Anura Perera',
    position: 'Founder',
    image: '/images/perera.jpg',
    bio: 'Anura Perera founded OceanOne Resort in 1985 with a vision to create an authentic Sri Lankan hospitality experience that would showcase the natural beauty and rich culture of his homeland. With a background in both hospitality and environmental conservation, Anura pioneered sustainable tourism practices long before they became industry standards. Now semi-retired, he serves as Chairman Emeritus and continues to inspire our team with his unwavering commitment to excellence and community development.'
  },
  management: [{
    id: 1,
    name: 'Lara Silva',
    position: 'Managing Director',
    image: '/images/lara.jpg',
    bio: "As Anura's beloved wife, Lara gives her full support to the resort's vision. With an MBA from Cornell University's School of Hotel Administration and experience at luxury properties worldwide, Lara started her journey with OceanOne in 2010 to lead the resort into a new era of sustainable luxury."
  }, {
    id: 2,
    name: 'David Fernandaz',
    position: 'Operations Director',
    image: '/images/davidf.jpg',
    bio: 'With over 20 years of experience in luxury hospitality across Asia, David oversees all operational aspects of OceanOne. His leadership was instrumental in achieving our sustainability certification and maintaining our exceptional service standards.'
  }, {
    id: 3,
    name: 'Amali de Silva',
    position: 'Culinary Director',
    image: '/images/amali.png',
    bio: 'Chef Amali trained at Le Cordon Bleu before returning to Sri Lanka to explore her culinary heritage. She leads our diverse dining experiences, with a focus on showcasing local ingredients and traditional cooking techniques with modern presentation.'
}]
};
export const sustainabilityData: SustainabilityMetric[] = [{
  id: 'water',
  title: 'Water Conservation',
  icon: 'droplet',
  value: '40%',
  description: 'Reduction in water usage since 2018',
  details: ['Advanced water recycling system treats and reuses 80% of greywater for garden irrigation', 'Rainwater harvesting system collects 2.5 million liters annually', 'Water-efficient fixtures in all guest rooms and public areas', 'Desalination plant provides 30% of resort water with minimal environmental impact']
}, {
  id: 'community',
  title: 'Community Support',
  icon: 'heart',
  value: '200+',
  description: 'Local youth trained through our hospitality program',
  details: ['Vocational training program provides hospitality skills and guaranteed internships', '85% of our staff are from surrounding communities', 'Local Artisan Marketplace supports 45 local craftspeople and artists', 'Annual education grants for 30 local students', 'Community kitchen provides 100 meals daily to local school children']
}, {
  id: 'eco',
  title: 'Eco-Friendly Initiatives',
  icon: 'leaf',
  value: '95%',
  description: 'Waste diverted from landfills',
  details: ['Zero single-use plastics throughout the resort', 'On-site composting converts food waste into fertilizer for our organic gardens', 'Solar installation provides 60% of resort energy needs', 'Coral reef restoration project has rehabilitated 3 acres of damaged reef', 'Electric vehicles for all on-property transportation', 'Biodegradable cleaning products and amenities']
}];