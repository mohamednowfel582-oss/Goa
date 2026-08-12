# HH Goa 2026 — Builder ID Card Generator

A modern, mobile-first web application for generating personalized **HH Goa 2026 Builder ID Cards** from a user's profile photo and builder information.

Users can upload a photo, enter their name and role, customize their builder identity, generate a branded event card, download it as a PNG, and share it through X.

## ✨ Features

* 📸 **Profile Photo Upload**

  * Upload a personal profile photo.
  * Supports common image formats such as JPG and PNG.
  * Handles different photo aspect ratios with automatic framing.

* 🪪 **Builder ID Card Generator**

  * Generates a personalized HH Goa 2026 Builder Pass.
  * Displays the user's name and primary role.
  * Includes a generated builder title and event information.
  * Uses event-focused visual themes.

* 🎨 **Customizable Builder Identity**

  * Multiple builder roles and technology-stack presets.
  * Multiple visual themes.
  * Custom builder title and Goa-themed motto.

* ⚡ **Real-Time Preview**

  * Preview the generated card before downloading.
  * Changes are reflected in the card design.

* 📥 **PNG Download**

  * Export the generated Builder ID Card as a real PNG image.
  * The downloaded image can be used directly on social media.

* 🔗 **Shareable Builder Card**

  * Generates a unique public share URL for a Builder Card.
  * The share page displays the generated card.

* 🐦 **X Sharing**

  * Opens an X post with a pre-filled caption.
  * Includes the required `#FrameInGoa` hashtag.
  * Includes a shareable URL for the generated Builder Card.

* 🔳 **Dynamic QR Code**

  * Generates a QR code associated with the Builder Card's share URL.
  * Allows users to access the generated card through the QR code.

* 📱 **Mobile Friendly**

  * Designed for mobile-first usage.
  * Responsive interface for desktop and mobile devices.

* 🔐 **No Login Required**

  * Users can generate cards without creating an account or signing in.

## 🎯 Project Objective

The objective of this project is to provide a fast and engaging way for HH Goa 2026 builders to create a personalized digital event identity.

The complete workflow is designed to be simple:

**Upload → Customize → Generate → Download → Share**

## 🧩 User Flow

```text
Open Application
       ↓
Upload Profile Photo
       ↓
Enter Name & Stack / Role
       ↓
Choose Builder Title / Theme
       ↓
Generate Builder ID Card
       ↓
Preview Card
       ↓
Download PNG
       ↓
Share to X / Scan QR
       ↓
Open Public Builder Card
```

## 🖥️ Application Sections

### 1. Builder Details

Users provide their basic information:

* Full Name
* Stack / Primary Role
* Profile Photo

### 2. Builder Title & Motto

Users can customize their builder identity using:

* Builder Title
* HH Goa Track
* Goa Slogan / Motto

### 3. Badge Visual Theme

The application provides multiple visual styles for the Builder Card, allowing users to select a design that matches their preferred builder identity.

### 4. Live Card Preview

The generated card is displayed in a dedicated preview area with:

* HH Goa branding
* Profile photo
* Builder title
* Name
* Role
* Track
* Motto
* Event information
* QR code
* Builder pass identifier

## 🛠️ Technology Stack

* **React**
* **TypeScript**
* **Vite**
* **CSS / Responsive UI**
* **Lucide React** — UI icons
* **qrcode.react** — Dynamic QR code generation
* **HTML-to-image / Canvas-based rendering** — PNG export
* **Google AI Studio** — Development and prototyping environment

## 📁 Project Structure

```text
src/
├── components/
│   └── BuilderCard.tsx
├── data/
│   └── themes.ts
├── types/
│   └── index.ts
├── App.tsx
└── main.tsx
```

> The exact project structure may vary depending on the generated application and deployment configuration.

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

* Node.js
* npm

### Installation

Clone the repository:

```bash
git clone <YOUR_REPOSITORY_URL>
cd <PROJECT_DIRECTORY>
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The application will then be available on the local development URL provided by Vite.

## 📦 Build for Production

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## 🔗 Sharing Architecture

Each generated Builder Card can be associated with a public share URL.

The sharing flow is:

```text
Generated Card
      ↓
Unique Share URL
      ↓
Public Share Page
      ↓
Builder Card Display
      ↓
X / QR Code
```

This allows a generated card to remain accessible outside the original application session.

## 🐦 X Sharing

The application provides a pre-filled X sharing flow containing:

* Builder introduction
* HH Goa 2026 reference
* Builder Card share URL
* `#FrameInGoa`
* `#HHGoa2026`

Example caption:

```text
Heading to HH Goa 2026 as a Builder! 🌴⚡
Check out my official Builder ID card:
[Generated Card URL]

#FrameInGoa #HHGoa2026
```

## 🔳 QR Code

The Builder Card includes a QR code that can be used to access the corresponding public Builder Card.

The QR code is generated dynamically from the card's share URL rather than using a fixed destination.

## 🎨 Design Principles

The application follows these design principles:

* **Event-focused branding**
* **Modern developer aesthetic**
* **Strong visual hierarchy**
* **Fast interaction**
* **Mobile-first layout**
* **Readable typography**
* **High-contrast controls**
* **Social-media-ready output**

The design intentionally avoids looking like a generic ID badge and instead presents the card as a digital identity for HH Goa builders.

## ⚡ Performance

The application is designed around a near-instant generation experience.

Key considerations include:

* Client-side image processing where possible
* Lightweight UI components
* Responsive rendering
* Minimal user interaction steps
* No mandatory authentication
* Direct PNG generation

## 🔒 Privacy

The application does not require users to create an account or provide login credentials before generating a Builder Card.

Users should review the deployment configuration and storage implementation before using the application with sensitive or private photographs.

## 📱 Responsive Design

The interface is designed for:

* Mobile phones
* Tablets
* Laptops
* Desktop screens

The Builder Card itself is optimized as a social-media-friendly digital graphic.

## 🏆 Task Requirements Covered

| Requirement          | Status |
| -------------------- | ------ |
| Photo upload         | ✅      |
| Name and role fields | ✅      |
| Builder title        | ✅      |
| Branded HH Goa card  | ✅      |
| Real-time preview    | ✅      |
| PNG download         | ✅      |
| Public share URL     | ✅      |
| X sharing            | ✅      |
| `#FrameInGoa`        | ✅      |
| QR code              | ✅      |
| Mobile-friendly UI   | ✅      |
| No login/signup gate | ✅      |

## 🔮 Future Improvements

Potential future enhancements include:

* More Builder Card themes
* Additional profile customization
* Advanced image positioning controls
* Social sharing analytics
* More event-specific templates
* Improved automatic photo framing
* Additional social-media export formats
* Custom QR styling
* Share-page analytics

## 👨‍💻 Author

**Mohamed Nowfel**

Computer Science & Engineering Student

### Project

**HH Goa 2026 — Builder ID Card Generator**

Built as a submission for the **HH Goa 2026 Shortlisting Task — Format B: Builder ID Card**.

## 📄 License

This project is intended for the HH Goa 2026 shortlisting task and demonstration purposes.
