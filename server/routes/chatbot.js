const router = require("express").Router();

const responses = {
  // Service related
  service: {
    keywords: ["service", "services", "find", "need", "looking", "want", "কাজ", "সার্ভিস", "খুঁজ"],
    reply: `We offer these services on CiviNest:

⚡ Electrician — wiring, repairs, installations
🔧 Plumber — pipe repairs, installations
🧹 Cleaner — home & office cleaning
💻 Technician — computer & device repairs
📚 Tutor — home tutoring for all subjects
❄️ AC Repair — AC servicing & repair

👉 Go to Services page to browse and request!`,
  },

  electrician: {
    keywords: ["electrician", "electric", "wiring", "electricity", "বিদ্যুৎ", "ইলেকট্রিশিয়ান"],
    reply: `To find an Electrician on CiviNest:

1. Go to **Services** page
2. Filter by category → select "Electrician"
3. Click **View Details** on any service
4. Click **Request This Service**
5. Wait for the provider to accept!`,
  },

  plumber: {
    keywords: ["plumber", "plumbing", "pipe", "water", "leak", "প্লাম্বার", "পাইপ"],
    reply: `To find a Plumber on CiviNest:

1. Go to **Services** page
2. Filter by category → select "Plumber"
3. Click **View Details**
4. Click **Request This Service**
5. Provider will accept and contact you!`,
  },

  tutor: {
    keywords: ["tutor", "teacher", "study", "education", "learn", "টিউটর", "শিক্ষক", "পড়াশোনা"],
    reply: `To find a Home Tutor on CiviNest:

1. Go to **Services** page
2. Filter by category → select "Tutor"
3. Browse available tutors
4. Click **Request This Service**
5. The tutor will accept your request!`,
  },

  cleaner: {
    keywords: ["clean", "cleaner", "cleaning", "sweep", "মোছা", "পরিষ্কার", "ক্লিনার"],
    reply: `To find a Cleaner on CiviNest:

1. Go to **Services** page
2. Filter by "Cleaner" category
3. Click **Request This Service**
4. Provider will contact you to schedule!`,
  },

  request: {
    keywords: ["request", "book", "booking", "how to", "রিকোয়েস্ট", "বুক", "কীভাবে"],
    reply: `How to Request a Service:

1. 🔍 Go to **Services** page
2. 🔎 Search or filter by category
3. 👁️ Click **View Details** on a service
4. ✅ Click **Request This Service**
5. 📋 Track in Dashboard → **My Requests**

Your request status will show:
- 🟡 Pending — waiting for provider
- 🟢 Accepted — provider confirmed
- ✅ Completed — service done`,
  },

  complaint: {
    keywords: ["complaint", "problem", "issue", "report", "অভিযোগ", "সমস্যা", "রিপোর্ট"],
    reply: `How to Submit a Complaint:

1. 🔑 Login to your account
2. 📊 Go to **Dashboard**
3. ⚠️ Click **Complaints** in sidebar
4. ✍️ Write your complaint
5. 📤 Click **Submit**

Our admin team will review and resolve it within 24-48 hours! 🕒`,
  },

  lostfound: {
    keywords: ["lost", "found", "missing", "item", "হারানো", "পাওয়া", "লস্ট"],
    reply: `How to use Lost & Found:

**If you lost something:**
1. Dashboard → **Lost & Found**
2. Select type "Lost" 🔴
3. Enter item title & description
4. Click **Post**

**If you found something:**
1. Dashboard → **Lost & Found**
2. Select type "Found" 🔵
3. Describe what you found
4. Click **Post**

Others can click **"I Found It!"** to help you! 🙋`,
  },

  events: {
    keywords: ["event", "events", "community", "join", "ইভেন্ট", "অনুষ্ঠান", "কমিউনিটি"],
    reply: `How to see Community Events:

1. 🔑 Login to your account
2. 📊 Go to **Dashboard**
3. 📅 Click **Community Events** in sidebar
4. Browse upcoming events
5. Click **Join Event** to participate!

Events are organized by our Admin team 🎉`,
  },

  register: {
    keywords: ["register", "signup", "sign up", "create account", "join", "নিবন্ধন", "রেজিস্টার", "একাউন্ট"],
    reply: `How to Register on CiviNest:

1. Click **Register** button on navbar
2. Enter your Full Name, Email, Password
3. Choose your role:
   • 👤 **Resident** — to request services
   • 🛠️ **Service Provider** — to offer services
4. Click **Register**

You can also register with:
- 🔵 Google account
- ⚫ GitHub account`,
  },

  provider: {
    keywords: ["provider", "offer", "sell", "business", "প্রোভাইডার", "সেবা দিতে", "কাজ করতে"],
    reply: `How to become a Service Provider:

1. 📝 Register as **Service Provider**
2. ⏳ Wait for **Admin Approval**
3. ✅ Once approved, login to Dashboard
4. 🛠️ Go to **My Services**
5. ➕ Add your services with price
6. 📥 Receive requests from residents!`,
  },

  review: {
    keywords: ["review", "rating", "rate", "feedback", "রিভিউ", "রেটিং", "মতামত"],
    reply: `How to Leave a Review:

1. Go to **Services** page
2. Click on the service you used
3. Scroll down to **Reviews** section
4. Choose your **star rating** ⭐
5. Write your feedback
6. Click **Submit Review**

Your honest review helps others choose better! 🙏`,
  },

  contact: {
    keywords: ["contact", "help", "support", "admin", "যোগাযোগ", "সাহায্য", "সাপোর্ট"],
    reply: `Need more help? Contact us:

📧 Email: support@civinest.com
📞 Phone: +880 1700-000000

Or visit our **Contact** page from the navigation bar.

We typically respond within 24 hours! ⏰`,
  },

  greeting: {
    keywords: ["hi", "hello", "hey", "help", "start", "হ্যালো", "হেই", "সালাম", "আসসালামু"],
    reply: `👋 Hello! Welcome to CiviNest Assistant!

I can help you with:
- 🔍 Finding services
- 📋 Making service requests
- ⚠️ Submitting complaints
- 🔍 Lost & Found
- 📅 Community events
- 📝 Registration help

What do you need help with today?`,
  },

  thanks: {
    keywords: ["thanks", "thank you", "great", "awesome", "ধন্যবাদ", "থ্যাংকস", "ভালো"],
    reply: `You're welcome! 😊

Is there anything else I can help you with?

Feel free to ask about:
- Services & Requests
- Complaints
- Lost & Found
- Community Events`,
  },
};

const getReply = (message) => {
  const lower = message.toLowerCase();

  for (const key in responses) {
    const { keywords, reply } = responses[key];
    if (keywords.some((kw) => lower.includes(kw))) {
      return reply;
    }
  }

  return `I'm not sure I understood that. 🤔

I can help you with:
- 🔍 **Finding services** — type "find electrician"
- 📋 **Service requests** — type "how to request"
- ⚠️ **Complaints** — type "submit complaint"
- 🔍 **Lost & Found** — type "lost item"
- 📅 **Events** — type "community events"
- 📝 **Register** — type "how to register"

Or contact us: support@civinest.com`;
};

router.post("/", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const reply = getReply(message);
    res.json({ reply });
  } catch (err) {
    console.error("Chatbot error:", err.message);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;