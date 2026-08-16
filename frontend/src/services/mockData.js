// ==========================================
// Operra Mock Data - Realistic University Data
// ==========================================
// This mock data will be replaced with real PostgreSQL/API data
// Data boundaries are kept clean for easy migration

// ==========================================
// STUDENTS DATA
// ==========================================

export const mockStudent = {
  id: "241FA04776",
  full_name: "Greeshma Reddy",
  email: "vu.241fa04776@vignan.ac.in",
  phone: "+91 9876543210",
  role: "student",
  department: "Computer Science and Engineering",
  year: 3,
  semester: 5,
  section: "A",
  batch: "2024",
  admission_date: "2022-08-15",
  dob: "2004-03-15",
  gender: "Female",
  blood_group: "O+",
  address: "Guntur, Andhra Pradesh",
  parent_name: "Mr. Ravi Kumar Reddy",
  parent_phone: "+91 9876543200",
  hostel: {
    block: "A",
    room: "302",
    floor: 3,
    bed: "Lower",
    allocation_date: "2024-08-01",
    semester_allocated: "Sem 5",
  },
  attendance: {
    overall: 92.5,
    classes_attended: 185,
    total_classes: 200,
  },
  cgpa: 8.7,
  active_complaints: 1,
  pending_laundry: 1,
};

export const mockStudents = [
  {
    id: "241FA04776",
    full_name: "Greeshma Reddy",
    email: "vu.241fa04776@vignan.ac.in",
    department: "CSE",
    year: 3,
    semester: 5,
    hostel: "A-302",
    cgpa: 8.7,
    status: "Active",
  },
  {
    id: "241FA04777",
    full_name: "Priya Sharma",
    email: "vu.241fa04777@vignan.ac.in",
    department: "ECE",
    year: 3,
    semester: 5,
    hostel: "A-302",
    cgpa: 8.9,
    status: "Active",
  },
  {
    id: "241FA04778",
    full_name: "Anjali Verma",
    email: "vu.241fa04778@vignan.ac.in",
    department: "CSE",
    year: 2,
    semester: 3,
    hostel: "A-305",
    cgpa: 9.1,
    status: "Active",
  },
  {
    id: "241FA04779",
    full_name: "Kavya Patel",
    email: "vu.241fa04779@vignan.ac.in",
    department: "IT",
    year: 3,
    semester: 5,
    hostel: "B-201",
    cgpa: 8.5,
    status: "Active",
  },
  {
    id: "241FA04780",
    full_name: "Sneha Iyer",
    email: "vu.241fa04780@vignan.ac.in",
    department: "EEE",
    year: 2,
    semester: 3,
    hostel: "B-203",
    cgpa: 8.8,
    status: "Active",
  },
];

// ==========================================
// MESS & MENU DATA
// ==========================================

export const mockTodayMenu = {
  date: new Date().toISOString().split("T")[0],
  day: new Date().toLocaleDateString("en-US", { weekday: "long" }),
  breakfast: {
    time: "07:30 - 09:30",
    items: ["Idli", "Sambar", "Coconut Chutney", "Tea/Coffee"],
    rating: 4.2,
    calories: 350,
    type: "South Indian",
  },
  lunch: {
    time: "12:30 - 14:30",
    items: ["Rice", "Dal", "Mixed Veg Curry", "Roti", "Curd", "Pickle"],
    rating: 4.5,
    calories: 650,
    type: "North Indian",
  },
  snacks: {
    time: "16:30 - 17:30",
    items: ["Vada", "Tea/Coffee"],
    rating: 3.8,
    calories: 250,
    type: "Snacks",
  },
  dinner: {
    time: "19:30 - 21:30",
    items: ["Chapati", "Dal Makhani", "Paneer Curry", "Rice", "Salad"],
    rating: 4.3,
    calories: 600,
    type: "North Indian",
  },
};

export const mockWeeklyMenu = {
  Monday: {
    breakfast: { time: "07:30 - 09:30", items: ["Poha", "Jalebi", "Tea/Coffee"], type: "North Indian" },
    lunch: { time: "12:30 - 14:30", items: ["Rice", "Sambar", "Veg Curry", "Curd"], type: "South Indian" },
    snacks: { time: "16:30 - 17:30", items: ["Pakora", "Tea/Coffee"], type: "Snacks" },
    dinner: { time: "19:30 - 21:30", items: ["Roti", "Dal", "Aloo Gobi", "Rice"], type: "North Indian" },
  },
  Tuesday: {
    breakfast: { time: "07:30 - 09:30", items: ["Idli", "Sambar", "Chutney", "Tea/Coffee"], type: "South Indian" },
    lunch: { time: "12:30 - 14:30", items: ["Pulao", "Raita", "Dal", "Papad"], type: "North Indian" },
    snacks: { time: "16:30 - 17:30", items: ["Samosa", "Tea/Coffee"], type: "Snacks" },
    dinner: { time: "19:30 - 21:30", items: ["Chapati", "Rajma", "Rice", "Salad"], type: "North Indian" },
  },
  Wednesday: {
    breakfast: { time: "07:30 - 09:30", items: ["Upma", "Chutney", "Tea/Coffee"], type: "South Indian" },
    lunch: { time: "12:30 - 14:30", items: ["Rice", "Dal", "Mixed Veg", "Roti"], type: "North Indian" },
    snacks: { time: "16:30 - 17:30", items: ["Bread Pakora", "Tea/Coffee"], type: "Snacks" },
    dinner: { time: "19:30 - 21:30", items: ["Roti", "Chole", "Rice", "Pickle"], type: "North Indian" },
  },
  Thursday: {
    breakfast: { time: "07:30 - 09:30", items: ["Dosa", "Sambar", "Chutney", "Tea/Coffee"], type: "South Indian" },
    lunch: { time: "12:30 - 14:30", items: ["Veg Biryani", "Raita", "Gravy"], type: "Biryani Special" },
    snacks: { time: "16:30 - 17:30", items: ["Cutlet", "Tea/Coffee"], type: "Snacks" },
    dinner: { time: "19:30 - 21:30", items: ["Chapati", "Dal Tadka", "Paneer", "Rice"], type: "North Indian" },
  },
  Friday: {
    breakfast: { time: "07:30 - 09:30", items: ["Puri", "Aloo Bhaji", "Tea/Coffee"], type: "North Indian" },
    lunch: { time: "12:30 - 14:30", items: ["Rice", "Rasam", "Veg Curry", "Curd"], type: "South Indian" },
    snacks: { time: "16:30 - 17:30", items: ["Vada", "Tea/Coffee"], type: "Snacks" },
    dinner: { time: "19:30 - 21:30", items: ["Roti", "Dal Makhani", "Aloo Matar", "Rice"], type: "North Indian" },
  },
  Saturday: {
    breakfast: { time: "07:30 - 09:30", items: ["Paratha", "Curd", "Pickle", "Tea/Coffee"], type: "North Indian" },
    lunch: { time: "12:30 - 14:30", items: ["Rice", "Dal", "Paneer Curry", "Roti"], type: "North Indian" },
    snacks: { time: "16:30 - 17:30", items: ["Bonda", "Tea/Coffee"], type: "Snacks" },
    dinner: { time: "19:30 - 21:30", items: ["Special Thali"], type: "Special" },
  },
  Sunday: {
    breakfast: { time: "07:30 - 09:30", items: ["Uttapam", "Sambar", "Chutney", "Tea/Coffee"], type: "South Indian" },
    lunch: { time: "12:30 - 14:30", items: ["Special Pulao", "Raita", "Sweet"], type: "Special" },
    snacks: { time: "16:30 - 17:30", items: ["Aloo Tikki", "Tea/Coffee"], type: "Snacks" },
    dinner: { time: "19:30 - 21:30", items: ["Chapati", "Dal", "Mix Veg", "Rice"], type: "North Indian" },
  },
};

export const mockMealAttendance = {
  breakfast: 487,
  lunch: 512,
  snacks: 398,
  dinner: 495,
  total: 550,
};

export const mockMessStats = {
  expectedStudents: 550,
  mealsServed: 487,
  foodCooked: 120,
  foodRemaining: 15,
  foodWaste: 5,
  wastePercentage: 4.2,
};

export const mockMessFeedback = [
  {
    id: "FB001",
    student_id: "241FA04776",
    student_name: "Greeshma Reddy",
    meal: "Lunch",
    date: "2024-01-16",
    rating: 4,
    quality: "Good",
    quantity: "Sufficient",
    cleanliness: 5,
    comments: "Food was tasty and fresh",
  },
  {
    id: "FB002",
    student_id: "241FA04777",
    meal: "Breakfast",
    date: "2024-01-16",
    rating: 3,
    quality: "Average",
    quantity: "Sufficient",
    cleanliness: 4,
    comments: "Could be better",
  },
];

// ==========================================
// HOSTEL & ROOMS DATA
// ==========================================

export const mockRooms = [
  {
    id: "A-301",
    block: "A",
    room: "301",
    floor: 3,
    capacity: 2,
    occupied: 2,
    students: [
      { id: "241FA04775", name: "Nisha Kumar" },
      { id: "241FA04776", name: "Greeshma Reddy" },
    ],
    status: "Occupied",
    semester: "Sem 5",
    amenities: ["Attached Bathroom", "WiFi", "Study Table", "Wardrobe"],
  },
  {
    id: "A-302",
    block: "A",
    room: "302",
    floor: 3,
    capacity: 2,
    occupied: 2,
    students: [
      { id: "241FA04777", name: "Priya Sharma" },
      { id: "241FA04781", name: "Ritu Singh" },
    ],
    status: "Occupied",
    semester: "Sem 5",
    amenities: ["Attached Bathroom", "WiFi", "Study Table", "Wardrobe"],
  },
  {
    id: "A-303",
    block: "A",
    room: "303",
    floor: 3,
    capacity: 2,
    occupied: 0,
    students: [],
    status: "Vacant",
    semester: "Sem 5",
    amenities: ["Attached Bathroom", "WiFi", "Study Table", "Wardrobe"],
  },
  {
    id: "B-201",
    block: "B",
    room: "201",
    floor: 2,
    capacity: 3,
    occupied: 2,
    students: [
      { id: "241FA04779", name: "Kavya Patel" },
      { id: "241FA04782", name: "Meera Joshi" },
    ],
    status: "Partial",
    semester: "Sem 5",
    amenities: ["Shared Bathroom", "WiFi", "Study Table", "Wardrobe"],
  },
];

export const mockHostelStats = {
  totalRooms: 120,
  occupied: 110,
  vacant: 10,
  occupancyRate: 91.7,
  totalStudents: 220,
  activeComplaints: 8,
  pendingMaintenance: 5,
};

// ==========================================
// COMPLAINTS & MAINTENANCE DATA
// ==========================================

export const mockComplaints = [
  {
    id: "CMP001",
    student_id: "241FA04776",
    student_name: "Greeshma Reddy",
    category: "Electrical",
    subcategory: "Fan",
    location: "Block A, Room 302",
    description: "Ceiling fan making loud noise and not rotating properly",
    priority: "High",
    status: "In Progress",
    created: "2024-01-15T10:30:00",
    updated: "2024-01-15T14:20:00",
    assigned_to: "Ravi Kumar (Electrician)",
    images: [],
  },
  {
    id: "CMP002",
    student_id: "241FA04776",
    student_name: "Greeshma Reddy",
    category: "Plumbing",
    subcategory: "Tap",
    location: "Block A, Room 302",
    description: "Water tap leaking continuously, wasting water",
    priority: "Medium",
    status: "Resolved",
    created: "2024-01-10T09:15:00",
    updated: "2024-01-12T16:45:00",
    resolved: "2024-01-12T16:45:00",
    assigned_to: "Suresh Rao (Plumber)",
    images: [],
  },
  {
    id: "CMP003",
    student_id: "241FA04777",
    student_name: "Priya Sharma",
    category: "Furniture",
    subcategory: "Chair",
    location: "Block A, Room 302",
    description: "Study chair leg broken, need replacement",
    priority: "Low",
    status: "Submitted",
    created: "2024-01-16T08:00:00",
    updated: "2024-01-16T08:00:00",
    assigned_to: null,
    images: [],
  },
  {
    id: "CMP004",
    student_id: "241FA04779",
    student_name: "Kavya Patel",
    category: "Electrical",
    subcategory: "Light",
    location: "Block B, Room 201",
    description: "Tube light not working",
    priority: "High",
    status: "Assigned",
    created: "2024-01-14T18:30:00",
    updated: "2024-01-15T09:00:00",
    assigned_to: "Ravi Kumar (Electrician)",
    images: [],
  },
];

export const mockMaintenanceTasks = [
  {
    id: "MNT001",
    complaint_id: "CMP001",
    title: "Fix ceiling fan",
    location: "Block A, Room 302",
    category: "Electrical",
    priority: "High",
    status: "In Progress",
    assigned_date: "2024-01-15",
    technician: "Ravi Kumar",
    description: "Ceiling fan making noise and not rotating properly",
    estimated_completion: "2024-01-16",
  },
  {
    id: "MNT002",
    complaint_id: "CMP004",
    title: "Replace tube light",
    location: "Block B, Room 201",
    category: "Electrical",
    priority: "High",
    status: "Assigned",
    assigned_date: "2024-01-15",
    technician: "Ravi Kumar",
    description: "Tube light not working",
    estimated_completion: "2024-01-17",
  },
  {
    id: "MNT003",
    complaint_id: "CMP002",
    title: "Fix water tap leak",
    location: "Block A, Room 302",
    category: "Plumbing",
    priority: "Medium",
    status: "Completed",
    assigned_date: "2024-01-11",
    completed_date: "2024-01-12",
    technician: "Suresh Rao",
    description: "Water tap leaking continuously",
  },
];

export const mockMaintenanceHistory = [
  {
    id: "MNT003",
    title: "Fix water tap leak",
    location: "Block A, Room 302",
    category: "Plumbing",
    completed_date: "2024-01-12",
    technician: "Suresh Rao",
    rating: 5,
  },
  {
    id: "MNT005",
    title: "Door hinge repair",
    location: "Block B, Room 205",
    category: "Carpentry",
    completed_date: "2024-01-10",
    technician: "Mohan Das",
    rating: 4,
  },
];

// ==========================================
// LAUNDRY DATA
// ==========================================

export const mockLaundryRequests = [
  {
    id: "LND001",
    student_id: "241FA04776",
    items: ["Shirts: 3", "Pants: 2", "Towels: 1"],
    quantity: 6,
    status: "Ready",
    requested: "2024-01-14",
    pickup: "2024-01-15",
    expectedReturn: "2024-01-17",
    actualReturn: "2024-01-17",
    charges: 120,
  },
  {
    id: "LND002",
    student_id: "241FA04776",
    items: ["Bedsheets: 2", "Pillowcases: 2"],
    quantity: 4,
    status: "Washing",
    requested: "2024-01-16",
    pickup: "2024-01-16",
    expectedReturn: "2024-01-18",
    charges: 80,
  },
];

// ==========================================
// NOTIFICATIONS & ANNOUNCEMENTS
// ==========================================

export const mockNotifications = [
  {
    id: "NOT001",
    type: "complaint",
    title: "Complaint Update",
    message: "Your complaint CMP001 is now In Progress",
    date: "2024-01-15T14:20:00",
    read: false,
    priority: "medium",
  },
  {
    id: "NOT002",
    type: "mess",
    title: "Menu Update",
    message: "Thursday special: Veg Biryani for lunch",
    date: "2024-01-15T10:00:00",
    read: false,
    priority: "low",
  },
  {
    id: "NOT003",
    type: "hostel",
    title: "Hostel Announcement",
    message: "Room inspection on January 20th, please keep rooms clean",
    date: "2024-01-14T18:00:00",
    read: true,
    priority: "high",
  },
  {
    id: "NOT004",
    type: "laundry",
    title: "Laundry Ready",
    message: "Your laundry LND001 is ready for collection",
    date: "2024-01-17T09:00:00",
    read: false,
    priority: "medium",
  },
];

export const mockAnnouncements = [
  {
    id: "ANN001",
    type: "Hostel",
    title: "Room Inspection - January 20th",
    message: "All hostel rooms will be inspected on January 20th. Please ensure rooms are clean and organized.",
    date: "2024-01-14",
    priority: "High",
    target: "All Students",
  },
  {
    id: "ANN002",
    type: "Mess",
    title: "Special Menu This Week",
    message: "Thursday Biryani Special and Saturday Special Thali. Don't miss it!",
    date: "2024-01-15",
    priority: "Medium",
    target: "All Students",
  },
  {
    id: "ANN003",
    type: "General",
    title: "Semester Exams Schedule",
    message: "Mid-semester exams will be conducted from February 5-12. Time table available on notice board.",
    date: "2024-01-13",
    priority: "High",
    target: "All Students",
  },
];

// ==========================================
// ANALYTICS & TRENDS DATA (Mock for display)
// ==========================================

export const mockAnalytics = {
  mealTrend: [
    { day: "Mon", breakfast: 480, lunch: 510, dinner: 490 },
    { day: "Tue", breakfast: 475, lunch: 505, dinner: 485 },
    { day: "Wed", breakfast: 490, lunch: 520, dinner: 500 },
    { day: "Thu", breakfast: 487, lunch: 512, dinner: 495 },
    { day: "Fri", breakfast: 495, lunch: 525, dinner: 505 },
    { day: "Sat", breakfast: 420, lunch: 480, dinner: 460 },
    { day: "Sun", breakfast: 410, lunch: 470, dinner: 455 },
  ],
  wasteTrend: [
    { day: "Mon", waste: 4.5 },
    { day: "Tue", waste: 3.8 },
    { day: "Wed", waste: 4.2 },
    { day: "Thu", waste: 4.0 },
    { day: "Fri", waste: 3.5 },
    { day: "Sat", waste: 5.2 },
    { day: "Sun", waste: 4.8 },
  ],
  complaintTrend: [
    { day: "Mon", complaints: 8 },
    { day: "Tue", complaints: 6 },
    { day: "Wed", complaints: 10 },
    { day: "Thu", complaints: 7 },
    { day: "Fri", complaints: 5 },
    { day: "Sat", complaints: 4 },
    { day: "Sun", complaints: 3 },
  ],
  occupancyTrend: [
    { month: "Aug", occupancy: 95 },
    { month: "Sep", occupancy: 94 },
    { month: "Oct", occupancy: 93 },
    { month: "Nov", occupancy: 92 },
    { month: "Dec", occupancy: 91 },
    { month: "Jan", occupancy: 92 },
  ],
};

// ==========================================
// STAFF DATA
// ==========================================

export const mockStaff = [
  {
    id: "STF001",
    name: "Ravi Kumar",
    role: "Electrician",
    department: "Maintenance",
    phone: "+91 9876543211",
    email: "ravi.kumar@vignan.ac.in",
    shift: "Morning",
    status: "Active",
  },
  {
    id: "STF002",
    name: "Suresh Rao",
    role: "Plumber",
    department: "Maintenance",
    phone: "+91 9876543212",
    email: "suresh.rao@vignan.ac.in",
    shift: "Morning",
    status: "Active",
  },
  {
    id: "STF003",
    name: "Mohan Das",
    role: "Carpenter",
    department: "Maintenance",
    phone: "+91 9876543213",
    email: "mohan.das@vignan.ac.in",
    shift: "Evening",
    status: "Active",
  },
  {
    id: "STF004",
    name: "Lakshmi Devi",
    role: "Mess Manager",
    department: "Mess",
    phone: "+91 9876543214",
    email: "lakshmi.devi@vignan.ac.in",
    shift: "Full Day",
    status: "Active",
  },
  {
    id: "STF005",
    name: "Rajesh Verma",
    role: "Warden",
    department: "Hostel",
    phone: "+91 9876543215",
    email: "rajesh.verma@vignan.ac.in",
    shift: "Full Day",
    status: "Active",
  },
];

// ==========================================
// SYSTEM STATUS & STATS
// ==========================================

export const mockSystemStats = {
  totalStudents: 550,
  hostelOccupancy: 91.7,
  activeComplaints: 8,
  pendingMaintenance: 5,
  todayMeals: 1892,
  foodWaste: 4.2,
  systemHealth: "Operational",
  lastUpdated: new Date().toISOString(),
};
