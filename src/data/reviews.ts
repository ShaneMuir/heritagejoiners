/**
 * Genuine Google reviews, reproduced verbatim. Add new ones here as they arrive.
 * Shared by /reviews and the homepage reviews strip.
 */

export interface Review {
  name: string;
  rating: number;
  source: string;
  job: string;
  text: string;
}

export const reviews: Review[] = [
  {
    name: 'Louise Brooke',
    rating: 5,
    source: 'Google',
    job: 'Staircase renovation over three floors',
    text: 'What can I say other than excellent! Our staircase is large and over 3 floors and was needing some tlc and what we ended up with was more than we could have wished for❤️ the quality and finish is gorgeous and everything from start to finish with this company was how it should be including great communication and great quote setup . Highly recommend if you want anything doing in your home would def use again for any future jobs we need! Everyone that visits is in love with the staircase and says it’s true part that’s changed the whole house to next level . Thanks again',
  },
  {
    name: 'Jeremy Betts',
    rating: 5,
    source: 'Google',
    job: 'Oak doors',
    // Line breaks are the reviewer's own; wording is untouched.
    text: [
      'We are extremely happy with Robs work and would recommend him to anyone. His attention to detail is second to none; he kept us informed throughout, is very knowledgeable and gave us excellent advice on oiling our oak doors.',
      'The house was left clean and tidy.',
      'If you need a quality skilled joiner who cares about his work give Rob a call.',
    ].join('\n\n'),
  },
  {
    name: 'Zuzana Dunster',
    rating: 5,
    source: 'Google',
    job: 'Timber sash window repair and refurbishment',
    text: 'I would highly recommend this business. Since the very first contact to the end of the job, Rob impressed by his communication, skill, care and eye for detail. He produces high quality work, uses high quality products and allows no shortcuts to guarantee durability. If you are looking for a skilled joiner, who is proud of his work and cares for the quality of the finish, give Rob a call.',
  },
  {
    name: 'Julie Marshall',
    rating: 5,
    source: 'Google',
    job: 'Kitchen strip-out and refit',
    text: 'I can personally recommend Rob todo a good quality job. He removed a full kitchen to enable an essential damp course be completed. Rob then refitted the kitchen replacing all worktops to give the kitchen a fresh new look. Rob also replaced skirting boards to all rooms. Reliable tradesman turned up on time.',
  },
  {
    name: 'David Arundel',
    rating: 5,
    source: 'Google',
    job: 'Garden gate, driveway repair and summerhouse window',
    // Paragraph breaks are the reviewer's own; wording is untouched.
    text: [
      'Have used Rob on several occasions. Always been pleased with his work.',
      'Rob is always prompt, professional, communicates well, goes beyond the call of duty and is competitively priced.',
      'Project 1: I needed a new garden gate. Rob uplifted the existing flagstones, made the gate from scratch, installed the gate and concrete pillars, re-set the flagstones and filled in the mortar. Very pleased with the result.',
      'Project 2: Had two annoying potholes in the drive. Rob removed all loose debris, cut out the shape to be filled, filled the potholes, smoothed them over and sealed them tight. Potholes have never come back!',
      'Project 3: Had a rotting window frame on my summerhouse. Other joiners had let me down. Rob removed the window frame, fitted a new window complete with safety glass panels, and ensured it matched the existing style of the other windows. Impressed beyond words & never been happier!',
      'Will be using him again in the future & can thoroughly recommend Rob for those jobs that need doing.',
    ].join('\n\n'),
  },
  {
    name: 'Charles Zulu',
    rating: 5,
    source: 'Google',
    job: 'Staircase part-removed and reassembled',
    text: 'Called Rob of Heritage Joiners to come and remove part of a staircase which was holding an Ottoman bed from going up to the second floor, Rob came promptly and removed part of the staircase, helped me get the bed up and reassembled the staircase again. Very professionally done and no would notice anything and staircase is as solid as ever. Prices were reasonable as well. Would highly recommend and will definitely engage again.',
  },
  {
    name: 'Guy Lister',
    rating: 5,
    source: 'Google',
    job: 'Dry lining, external oak staircases and doors',
    // Line breaks are the reviewer's own; wording is untouched.
    text: [
      'Many thanks to Rob at Heritage Joiners.',
      'He dry-lined a room for us, then continued with the construction of external oak staircases and doors.',
      'Great joinery skills.',
      'Would definitely recommend to others and will use again next time 👌',
    ].join('\n\n'),
  },
  {
    name: 'Lynette Gibson',
    rating: 5,
    source: 'Google',
    job: 'Mock Tudor boarding repair and board matching',
    text: 'Rob from our first meeting about the work required has been excellent. He helped us locate the correct materials, and he even waited while a sample arrived so we could double check this was the item we had expected. (We needed to get a close match).Rob is always quick to answer any questions. He is polite and friendly. His work is excellent. Rob really cares about what he is doing. He goes the extra mile to make sure everything is perfect. We are so pleased with the work Rob has done today. (See photos). We wouldn\'t hesitate to recommend him, and we will be keeping his number in case we need a joiner again.',
  },
  {
    name: 'Rich',
    rating: 5,
    source: 'Google',
    job: 'Garden bar re-panelling and waterproofing',
    // Paragraph breaks are the reviewer's own; wording is untouched.
    text: [
      'Rob did a great job re-panelling and waterproofing the outside of my garden bar last week. Really pleased with how it’s turned out!',
      'He was friendly, helpful and quick to respond from the start, and kept me updated throughout. It was also a nice touch that he checked in a few days later to make sure everything was OK.',
      'Really happy with the work and the communication throughout. Would definitely recommend!',
    ].join('\n\n'),
  },
  {
    name: 'Michele Wilson',
    rating: 5,
    source: 'Google',
    job: 'Three jobs over six months',
    text: 'Rob has carried out 3 jobs for me over the past 6 months. He is polite friendly and has great attention to detail. Rob explains the process of work well with timings and explanation of costs. Tidy prompt and always reliable workman which is a gift in anyone . I keep robs number and use his skills regularly and wouldn\'t go anywhere else now.no job is too big or small and his skills are endless.',
  },
  {
    name: 'Claire Marsh',
    rating: 5,
    source: 'Google',
    job: 'Side gate',
    text: 'Rob did my gate at the side of my house excellent work man ship . Excellent quality gate I will be using him again for woodwork on my house .',
  },
];

export const reviewCount = reviews.length;
export const averageRating = (reviews.reduce((sum, r) => sum + r.rating, 0) / reviewCount).toFixed(1);
