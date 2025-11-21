# Portfolio Website - ELAGAMY

A complete, professional portfolio website built with HTML, CSS, and JavaScript (no frameworks).

## 📁 Project Structure

```
cv/
├── index.html              # Home page (Landing)
├── about.html              # About Me page
├── projects.html           # Projects listing page
├── project-details.html    # Individual project details page
├── services.html           # Services page
├── skills.html             # Skills page
├── contact.html            # Contact page with form
├── css/
│   └── style.css          # Main stylesheet
├── js/
│   └── script.js          # Main JavaScript file
└── assets/
    ├── images/            # Project images, profile picture
    └── icons/             # Icons (if needed)
```

## 🚀 Getting Started

1. **Open the website**: Simply open `index.html` in your web browser
2. **Local Server (Recommended)**: For best results, use a local server:
   - Using XAMPP: Place the project in `htdocs` folder and access via `http://localhost/cv/`
   - Using Python: Run `python -m http.server` in the project directory
   - Using Node.js: Install `http-server` and run `npx http-server`

## ✨ Features

- ✅ **7 Complete Pages**: Home, About, Projects, Services, Skills, Contact, Project Details
- ✅ **Fully Responsive**: Works perfectly on mobile, tablet, and desktop
- ✅ **Modern Design**: Clean, professional UI with smooth animations
- ✅ **Working Contact Form**: JavaScript validation with success modal
- ✅ **Smooth Animations**: Fade-in effects and scroll animations
- ✅ **Navigation Bar**: Fixed header with active page highlighting
- ✅ **Project Showcase**: Grid layout with project cards and detail pages
- ✅ **Skills Visualization**: Animated progress bars
- ✅ **W3C Valid Code**: Clean, semantic HTML

## 🎨 Customization

### Replace Placeholder Content

1. **Name & Title**: Edit `index.html` and replace "Ahmed Elagamy" with your name
2. **Profile Image**: Add your profile picture to `assets/images/profile.jpg`
3. **Project Images**: Add project screenshots to `assets/images/project1.jpg`, `project2.jpg`, etc.
4. **Contact Information**: Update links in `contact.html`:
   - WhatsApp number
   - Email address
   - GitHub username
   - LinkedIn profile

### Update Colors

Edit CSS variables in `css/style.css`:
```css
:root {
    --primary-color: #2563eb;    /* Main brand color */
    --primary-dark: #1e40af;     /* Darker shade */
    --accent-color: #0ea5e9;     /* Accent color */
    /* ... more variables */
}
```

### Add Your Projects

Edit `project-details.html` JavaScript section to add/modify project data.

## 📝 Pages Overview

### 1. Home Page (`index.html`)
- Hero section with name and job title
- Call-to-action buttons
- Smooth gradient background

### 2. About Page (`about.html`)
- Professional bio
- Profile image
- Experience & education timeline
- Download CV button

### 3. Projects Page (`projects.html`)
- Grid of project cards
- Each card links to project details
- Hover effects and animations

### 4. Project Details (`project-details.html`)
- Full project information
- Technologies used
- Key features list
- Dynamic content loading

### 5. Services Page (`services.html`)
- 4 service cards with icons
- Web Development, Web Design, System Development, Database Design
- Hover animations

### 6. Skills Page (`skills.html`)
- Technical skills with animated progress bars
- Soft skills section
- Two-column layout

### 7. Contact Page (`contact.html`)
- Working contact form with validation
- Social media links (WhatsApp, Email, GitHub, LinkedIn)
- Success modal popup

## 🔧 Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with CSS variables, flexbox, grid
- **JavaScript**: Form validation, animations, interactions
- **No Frameworks**: Pure vanilla JavaScript

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 📄 License

This project is open source and available for personal and commercial use.

## 👤 Author

**ELAGAMY**
- Portfolio: [Your Website]
- Email: contact@elagamy.com

---

**Note**: Replace placeholder images with your actual images. The website uses placeholder images that will load if local images are not found.

