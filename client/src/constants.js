// value = what the database stores; label = what visitors read
export const CATEGORIES = [
  { value: 'Rights', label: "Women's Rights", color: '#6b3fa0', blurb: 'Laws that protect you at home, at work and in public.' },
  { value: 'Scheme', label: 'Government Schemes', color: '#137a68', blurb: 'Benefits and programmes you may be eligible for.' },
  { value: 'Helpline', label: 'Helplines', color: '#c62f2f', blurb: 'Numbers to call for urgent help or advice.' },
  { value: 'Organization', label: 'Support Organizations', color: '#2456a6', blurb: 'Groups that offer counselling, legal aid and training.' },
];
export const categoryOf = (value) => CATEGORIES.find((c) => c.value === value) || CATEGORIES[0];
