# 📄 PDF Chat Application

An AI-powered PDF Chat Application that allows users to upload one or multiple PDF documents and ask questions about their content in natural language. The application uses Retrieval-Augmented Generation (RAG), embeddings, and vector search to provide accurate answers based on uploaded documents.

## 🚀 Features

- Upload one or multiple PDF files
- Extract and process PDF content
- Text chunking for efficient retrieval
- Generate embeddings for document chunks
- Semantic search using cosine similarity
- AI-powered question answering
- Source citation support
- Real-time chat interface
- Responsive UI

---

## 🛠️ Tech Stack

### Frontend
- Next.js
- Tailwind CSS
- Axios

### Backend
- Node.js
- Express.js

### AI & RAG
- LangChain
- Embeddings Model
- Vector Store
- Retrieval-Augmented Generation (RAG)

---

## 📂 Project Structure

```bash
pdf-chat-app/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── controllers/
│   ├── services/
│   ├── routes/
│   ├── middleware/
│   ├── uploads/
│   └── package.json
│
└── README.md
```

---

## ⚙️ How It Works

### 1. Upload PDFs

Users upload one or multiple PDF documents.

### 2. Extract Text

The backend extracts text from PDFs and splits it into smaller chunks.

### 3. Generate Embeddings

Each chunk is converted into vector embeddings.

### 4. Store Vectors

Document chunks and embeddings are stored in memory/vector store.

### 5. Ask Questions

Users ask questions through the chat interface.

### 6. Semantic Search

The system converts the question into an embedding and finds the most relevant chunks using cosine similarity.

### 7. Generate Answer

Relevant chunks are sent to the LLM to generate context-aware responses.

---

## 🔧 Installation

### Clone Repository

```bash
git clone https://github.com/ravikant03/pdf-chat-app.git
cd pdf-chat-app
```

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file:

```env
PORT=5000
GROQ_API_KEY=your_api_key
```

Start Backend:

```bash
npm run dev
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

## 🌐 Deployment

### Backend
- Render

### Frontend
- Netlify


---

## 💡 Future Improvements

- Conversation history
- Authentication & Authorization
- Persistent vector database
- Multi-PDF knowledge base
- Streaming responses
- PDF highlighting
- Citation links
- Multi-language support

---

## 🎯 Learning Outcomes

This project demonstrates:

- Retrieval-Augmented Generation (RAG)
- Vector Embeddings
- Semantic Search
- LangChain Integration
- Full Stack Development
- AI Application Development
- API Integration

---

## 👨‍💻 Author

Ravikant Mishra

### Connect With Me

- LinkedIn: https://www.linkedin.com/in/ravikant-m-43260a270/
- GitHub: https://github.com/ravikant03

---

## ⭐ Support

If you found this project useful, please give it a star on GitHub.