# Eligix | AI-Powered Placement Portal

Eligix is an intelligent placement bridge connecting students with dream companies through automated eligibility matching and AI-driven skill gap analysis.

## 🚀 Local Hosting Roadmap

Follow these steps to get Eligix running on your local machine:

### 1. Prerequisites
- **Node.js**: Ensure you have Node.js (version 18.0 or later) installed. [Download here](https://nodejs.org/).
- **Terminal**: Use a terminal like Command Prompt, PowerShell, or Terminal (macOS/Linux).

### 2. Setup Project
- **Clone/Download**: Download the source code to a folder on your computer.
- **Install Dependencies**: Open your terminal in the project folder and run:
  ```bash
  npm install
  ```

### 3. Environment Variables
- Create a `.env` file in the root directory (if it doesn't exist).
- Add your Google API Key for GenAI features:
  ```env
  GOOGLE_GENAI_API_KEY=your_api_key_here
  ```

### 4. Launch Development Server
- Start the app by running:
  ```bash
  npm run dev
  ```
- The application will be available at: [http://localhost:9002](http://localhost:9002)

### 5. AI Development (Optional)
- To run Genkit for AI debugging, use:
  ```bash
  npm run genkit:dev
  ```

## 📂 Project Structure
- `src/app`: Main pages (Landing, Login, Dashboards).
- `src/components`: UI elements and layouts.
- `src/ai`: Genkit flows for skill recommendations.
- `src/lib`: Core logic and eligibility engine.

## 🛠️ Tech Stack
- **Frontend**: Next.js 15, React 19, Tailwind CSS.
- **UI Components**: ShadCN UI + Lucide Icons.
- **Backend/AI**: Genkit (Google Gemini), Firebase.
