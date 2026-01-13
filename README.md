# Cloud Storage

**Cloud Storage** — is a React-based application for configuring third-party cloud storage providers (such as AWS S3 and Google Cloud Storage) and generating a destination JSON based on user input.

This project was implemented as part of the test assignment **“Front-End Test: S3 Destination Builder (Cloud Storage)”**.

---

## ✨ Features

- 🔹 Cloud storage provider selection (AWS / GCP)
- 🔹 Dynamic provider configuration form
- 🔹 Config-driven architecture (easy to add new providers)
- 🔹 Form validation:
    - frontend validation (Zod)
    - mocked backend validation
- 🔹 Destination JSON generation according to documentation
- 🔹 Responsive layout (reacts to available container width, not only viewport)
- 🔹 Destination JSON preview in the UI

---

## 🧱 Tech Stack

- **React 19**
- **TypeScript**
- **Vite**
- **React Hook Form**
- **Zod**
- **Tailwind CSS**
- **ESLint + Prettier**

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** `>= 20.19.6`
- **npm**

### Installation

```bash
npm install
```
---

## Project Compiler

```bash
npm run dev
```
Run in development mode

After that, the application will be available at:
http://localhost:5173

### Production build
```bash
npm run build
npm run preview
```

---

## 🖥️ Application Flow

### Screen 1 — Provider Selection

- 🔹 The user selects a cloud storage provider (AWS or GCP)
- 🔹 The architecture allows easy extension with additional providers

### Screen 2 — Provider Configuration Form

- 🔹 The first field is a Select used to choose the provider
- 🔹 Other fields are rendered dynamically based on the selected provider
- 🔹 Provider selection behavior is consistent when:
    - 🔹 the provider was chosen on Screen 1
    - 🔹 the user clicks Cancel and returns to Screen 1
    - 🔹 the provider is changed via the Select on Screen 2

---

## 🧪 Validation Logic

### Frontend validation

Implemented using Zod together with react-hook-form.

---

## 📚 References

AWS Storage Docs
https://docs.qencode.com/tutorials/media-storage/third-party-storage/aws/

GCP Storage Docs
https://docs.qencode.com/tutorials/media-storage/third-party-storage/gcp/

Figma Design
https://www.figma.com/design/As89xZxVWDEjXffNRFkXZr/Test-Assignment

---

## AWS Example

```json
{
  "destination": {
    "url": "s3://s3.us-west-oregon.amazonaws.com/bingo",
    "key": "45th8i",
    "secret": "slavT56&",
    "permissions": "public-read",
    "storage_class": "REDUCED_REDUNDANCY"
  }
}
```
## GCP Example

```json
{
  "destination": {
    "url": "s3://storage.googleapis.com/volvo",
    "key": "er677v",
    "secret": "vlab45F$",
    "permissions": "permissions"
  }
}
```
