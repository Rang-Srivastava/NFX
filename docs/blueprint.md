# **App Name**: CompliTrack HR

## Core Features:

- Secure User Authentication & Role Management: Employees and HR can log in using email/password authentication. The system differentiates user roles (HR/Employee) to control access to dashboards and functionalities, using Firebase Authentication in demo mode.
- HR Policy Management: HR users can create and 'upload' (mock upload) new policy documents, providing a title, description, and effective date. HR can also view a list of all existing policies, using Firestore to store policy data.
- Policy Draft Assistant: An AI-powered tool that helps HR generate initial policy drafts or concise summaries based on keywords or topics provided by the user, streamlining policy creation.
- Employee Policy Acknowledgment: Employees can view assigned policies, read full content in a scrollable container, mark 'I have read and understood' via a checkbox, and submit their acknowledgment. The acknowledge button is enabled only after scrolling and checking.
- Acknowledgement Tracking & Status: The system records each employee's acknowledgment, storing the employee ID, policy ID, and a timestamp. It prevents duplicate acknowledgments and displays policy status (Pending/Acknowledged) in real-time using Firestore.
- Intuitive HR Dashboard: A central interface for HR with overview cards displaying key metrics such as total policies, total employees, and pending acknowledgments, offering quick oversight and access to detailed policy lists.
- Personalized Employee Dashboard: An employee-centric view listing policies assigned to them. Each policy card shows its title, a short description, and a clear status badge (Pending / Acknowledged), facilitating easy tracking and access.

## Style Guidelines:

- Primary Color (interactive elements, branding): A professional, calm Muted Blue-Grey (#5F6F7A), offering clear visibility on lighter backgrounds.
- Background Color: A very light, almost off-white, desaturated Blue-Grey (#F5F8F9) for an expansive, clean canvas.
- Accent Color (highlights, subtle actions): A soft, desaturated Cyan-Green (#84C0B8) for subtle visual differentiation without being distracting.
- Headings Text: Dark Charcoal (#2E3436) for excellent readability and a strong, modern presence.
- Body Text: A gentle Soft Grey (#636566) ensuring long-form policy content is comfortable to read.
- Error States: A subtle red, such as #E56464, to provide clear feedback without harshness.
- Headlines and body text: 'Inter' (sans-serif), chosen for its modern, neutral, and highly readable qualities, supporting the minimalist HR SaaS aesthetic.
- Use subtle, line-based icons throughout the application to maintain a clean, modern, and professional visual style, aligning with the generous spacing.
- Features a minimalist HR SaaS look with generous spacing, soft shadows on UI elements, rounded corners, and minimal borders, ensuring a clean and airy presentation. The design will be fully mobile responsive across all screens.
- Incorporate smooth hover effects for interactive elements, subtle UI animations to guide user attention, and a confirmation toast message after successful policy acknowledgment for clear feedback.