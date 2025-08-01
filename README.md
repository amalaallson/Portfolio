# Team Portfolio Website

A modern, professional portfolio website for a 4-member development team built with React.js, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Modern Dark Theme**: Professional dark-themed design with glass morphism effects
- **3D Animated Background**: Interactive particle system using Three.js
- **Smooth Animations**: Framer Motion animations for smooth transitions and interactions
- **Responsive Design**: Fully responsive design that works on all devices
- **Interactive Cards**: 3D tilting effects on team member and project cards
- **Smooth Scrolling**: Seamless navigation between sections
- **Contact Form**: Functional contact form with validation
- **Project Filtering**: Filter projects by team member

## 🛠️ Tech Stack

- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Three.js** for 3D background effects
- **Vite** for fast development

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.tsx          # Navigation component
│   ├── TeamCard.tsx        # Team member card
│   ├── ProjectCard.tsx     # Project card
│   └── AnimatedBackground.tsx # 3D background
├── pages/
│   ├── Home.tsx           # Home page
│   ├── Team.tsx           # Team page
│   ├── Projects.tsx       # Projects page
│   └── Contact.tsx        # Contact page
├── data/
│   └── members.ts         # Team member data
└── index.css              # Global styles
```

## 🎨 Design Features

- **Glass Morphism**: Translucent cards with backdrop blur
- **Gradient Text**: Custom gradient text effects
- **Hover Animations**: 3D card tilting and scaling effects
- **Particle System**: Dynamic 3D background with connecting lines
- **Smooth Transitions**: Fade-in animations for all elements

## 👥 Team Members

1. **Amala Allson**
   - Languages: C, Python, Java
   - Projects: Chat App, Educational App

2. **Anandh**
   - Languages: C, Python
   - Projects: BMI Calculator, Jump Rope Jump Counter

3. **Akshaya K**
   - Languages: C, Python
   - Projects: E-commerce Website

4. **Akshaya M**
   - Languages: C, Python
   - Projects: E-commerce Website

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd portfolio-team
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Building for Production

```bash
npm run build
```

## 🎯 Key Features

### Home Page
- Welcome section with team statistics
- Animated scroll indicator
- Floating background elements
- Call-to-action button

### Team Page
- Individual team member cards
- Language skill badges
- Project previews
- Social media links
- Team statistics

### Projects Page
- Filterable project grid
- Technology tags
- GitHub and demo links
- Project statistics

### Contact Page
- Functional contact form
- Team member contact information
- Response time indicators

## 🎨 Customization

### Colors
The color scheme can be customized in `tailwind.config.js`:
```javascript
colors: {
  primary: '#1a1a1a',
  secondary: '#2d2d2d',
  accent: '#00d4ff',
  text: '#ffffff',
  'text-secondary': '#a0a0a0',
}
```

### Team Data
Update team member information in `src/data/members.ts`:
```typescript
export const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: "Your Name",
    languages: ["JavaScript", "Python"],
    projects: [...],
    email: "your.email@example.com"
  }
]
```

## 📱 Responsive Design

The website is fully responsive and optimized for:
- Mobile devices (320px+)
- Tablets (768px+)
- Desktop (1024px+)
- Large screens (1440px+)

## 🚀 Performance

- Lazy loading for animations
- Optimized Three.js rendering
- Efficient CSS animations
- Minimal bundle size

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Three.js for 3D graphics
- Framer Motion for animations
- Tailwind CSS for styling
- React community for inspiration

---

Built with ❤️ by the development team 