# **App Name**: Sales Insights Hub

## Core Features:

- User Authentication: Secure user authentication via Email/Google Sign-in using Firebase Authentication.
- Data Upload: Upload sales data from CSV/Excel files and store it in Firebase Storage.
- Data Storage: Store structured sales data (ProductName, Category, Region, Date, SalesAmount, QuantitySold) in Firebase Firestore.
- Sales Dashboard: Display key sales metrics through interactive charts (Total Sales, Monthly Sales Trends, Category-wise Performance, Region-wise Revenue, Best-Selling Products) using Chart.js or Recharts.
- Data Filtering: Filter dashboard data by year, category, and region.
- Automated Insights: Leverage generative AI to generate textual summaries of findings. For example: Sales peaked in December, driven by Electronics category
- Report Export: Allow users to export dashboard reports in Excel or PDF format.

## Style Guidelines:

- Primary color: Deep blue (#3F51B5) for a professional and trustworthy feel, drawing inspiration from corporate environments but avoiding a sterile aesthetic.
- Background color: Very light blue (#E8EAF6), a subtle tint of the primary color at low saturation (20%) and high brightness, supporting the dark scheme.
- Accent color: Purple (#7E57C2), analogous to the primary blue, offering good contrast due to its distinct brightness and saturation.
- Headline font: 'Space Grotesk' sans-serif for a computerized look; body font: 'Inter' for longer text
- Use minimalist, clear icons to represent data categories and actions.
- Implement a modern dashboard layout with sidebar navigation, summary cards, and interactive charts.
- Incorporate subtle animations for chart updates and data loading to enhance user experience.