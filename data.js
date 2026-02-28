// =============================================
// KKPS SITE DATA — Managed via Admin Dashboard
// =============================================
const KKPS = {
  school: {
    name: "Kanyakubja Public School",
    tagline: "Shaping Minds · Building Futures",
    est: "1961",
    address: "The Mall, Kanpur - 208001, Uttar Pradesh",
    phone: "+91-0512-2330410",
    email: "contact@kkps.co.in",
    hours: "Mon–Sat: 7:30 AM – 2:00 PM",
    affiliation: "CBSE Affiliated"
  },

  announcements: [
    "Admissions Open 2025-26 — Apply Now",
    "Class X Board Results: 98.4% Pass",
    "Class XII Board Results: 97.8% Pass",
    "Annual Sports Day: March 15, 2025",
    "Science Exhibition: April 10, 2025",
    "Parent Teacher Meeting: March 20, 2025"
  ],

  notices: [
    { date: "15", month: "MAR", title: "Annual Sports Day 2025", desc: "All students assemble at school ground by 8:00 AM in sports uniform", badge: "Event" },
    { date: "20", month: "MAR", title: "Parent-Teacher Meeting", desc: "PTM for Classes VI to X from 9:00 AM to 1:00 PM", badge: "Important" },
    { date: "01", month: "APR", title: "New Academic Session Begins", desc: "New academic year 2025-26 commences for all classes", badge: "Academic" },
    { date: "10", month: "APR", title: "Science Exhibition 2025", desc: "Annual Science exhibition open to students of Classes VII to XII", badge: "Event" },
    { date: "30", month: "APR", title: "Admission Last Date — Class XI", desc: "Last date for submitting Class XI admission forms 2025-26", badge: "Admissions" },
    { date: "05", month: "MAY", title: "Summer Vacation Begins", desc: "School will remain closed from May 5 to June 15, 2025", badge: "Holiday" }
  ],

  toppers_x: [
    { name: "Aditi Agarwal", pct: "98.6", year: "2024", img: "" },
    { name: "Vivek Pandey", pct: "97.8", year: "2024", img: "" },
    { name: "Sakshi Srivastava", pct: "97.2", year: "2024", img: "" },
    { name: "Rahul Kesarwani", pct: "96.8", year: "2024", img: "" },
    { name: "Meera Tripathi", pct: "96.4", year: "2024", img: "" },
    { name: "Nikhil Chaurasia", pct: "96.0", year: "2024", img: "" }
  ],

  toppers_xii: [
    { name: "Pooja Bajpai", stream: "Science", pct: "97.4", year: "2024", img: "" },
    { name: "Arjun Mathur", stream: "Science", pct: "96.8", year: "2024", img: "" },
    { name: "Divya Shukla", stream: "Commerce", pct: "96.2", year: "2024", img: "" },
    { name: "Tanmay Singh", stream: "Commerce", pct: "95.8", year: "2024", img: "" },
    { name: "Kavya Yadav", stream: "Arts", pct: "95.4", year: "2024", img: "" },
    { name: "Harsh Awasthi", stream: "Science", pct: "95.0", year: "2024", img: "" }
  ],

  birthdays: [
    { name: "Ananya Singh", cls: "Class X-A", date: "Feb 27", img: "" },
    { name: "Rohan Gupta", cls: "Class XII-B", date: "Feb 27", img: "" },
    { name: "Priya Verma", cls: "Class IX-C", date: "Feb 28", img: "" },
    { name: "Aditya Sharma", cls: "Class XI-A", date: "Feb 28", img: "" },
    { name: "Sneha Tiwari", cls: "Class VIII-B", date: "Feb 25", img: "" },
    { name: "Karan Mishra", cls: "Class VII-A", date: "Feb 26", img: "" }
  ],

  gallery: [
    { label: "Annual Day 2024", emoji: "🎭", span: "wide" },
    { label: "Sports Day", emoji: "🏃", span: "" },
    { label: "Science Lab", emoji: "🔬", span: "" },
    { label: "Art Exhibition", emoji: "🎨", span: "tall" },
    { label: "Library", emoji: "📚", span: "" },
    { label: "Music & Culture", emoji: "🎵", span: "" },
    { label: "Diwali Celebrations", emoji: "🌺", span: "wide" },
    { label: "Award Ceremony", emoji: "🏆", span: "" }
  ],

  stats: [
    { num: 63, suffix: "+", label: "Years of Excellence" },
    { num: 3500, suffix: "+", label: "Students Enrolled" },
    { num: 120, suffix: "+", label: "Dedicated Faculty" },
    { num: 98, suffix: "%", label: "Board Pass Rate" },
    { num: 50, suffix: "+", label: "Awards Won" }
  ]
};

// Load from localStorage if admin has saved
(function() {
  const saved = localStorage.getItem('kkps_data');
  if (saved) {
    try {
      const d = JSON.parse(saved);
      Object.assign(KKPS, d);
    } catch(e) {}
  }
})();
