export interface Testimonial {
  id: number;
  name: string;
  location: string;
  image: string;
  rating: number;
  text: string;
}
export const testimonials: Testimonial[] = [{
  id: 1,
  name: 'Sarah Thompson',
  location: 'London, UK',
  image: '/images/sarah.jpg',
  rating: 5,
  text: "Our honeymoon at OceanOne was nothing short of magical. The private beach dinner under the stars was an experience we'll cherish forever. The staff went above and beyond to make every moment special."
}, {
  id: 2,
  name: 'Michael Rodriguez',
  location: 'Barcelona, Spain',
  image: '/images/michael.jpg',
  rating: 5,
  text: "As a travel photographer, I've stayed at many luxury resorts, but OceanOne stands out for its perfect blend of authentic Sri Lankan culture and modern luxury. The sunrise yoga sessions on the beach were the highlight of my stay."
}, {
  id: 3,
  name: 'The Wilson Family',
  location: 'Sydney, Australia',
  image: '/images/wilson.jpg',
  rating: 5,
  text: 'Traveling with three children can be challenging, but OceanOne made our family vacation effortless and memorable. The kids club activities were creative and engaging, and the family suite was spacious and beautifully designed.'
}, {
  id: 4,
  name: 'David Chen',
  location: 'Singapore',
  image: '/images/david.jpg',
  rating: 5,
  text: 'We chose OceanOne for our anniversary, and it exceeded all expectations. The Serenity Spa treatments were exceptional, and the attention to detail throughout the resort made us feel truly valued as guests.'
}, {
  id: 5,
  name: 'Marry Johnson',
  location: 'New York, USA',
  image: '/images/marry.jpg',
  rating: 4,
  text: "The culinary experience at OceanOne is worth the trip alone. Each restaurant offers something unique, but the seafood at the beachfront grill was the best I've ever tasted. The cooking class with Chef Amali was a wonderful bonus."
}];