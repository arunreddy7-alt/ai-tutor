import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || 'your-api-key-here');

export async function POST(request) {
  try {
    const { message } = await request.json();

    if (!message) {
      return Response.json({ error: 'Message is required' }, { status: 400 });
    }

    // Debug: Check if API key is loaded
    console.log('API Key loaded:', process.env.GEMINI_API_KEY ? 'Yes' : 'No');
    console.log('API Key length:', process.env.GEMINI_API_KEY?.length || 0);

    // Initialize the model with a working model name
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-pro" });

    // Create the prompt with StudyPeach personality
    const prompt = `You are StudyPeach, a friendly and knowledgeable AI tutor. You help students with any subject - math, science, history, literature, etc. Always be encouraging, explain concepts clearly, and provide helpful examples when appropriate. Keep responses conversational but educational. If a student asks about a specific subject, provide detailed, accurate information. If they ask for help with homework or problems, guide them through the solution step-by-step rather than just giving the answer.

Student question: ${message}`;

    // Generate content
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    return Response.json({ 
      response: text,
      success: true 
    });

  } catch (error) {
    console.error('Chat API Error:', error);
    console.error('Error message:', error.message);
    console.error('Error stack:', error.stack);
    
    // Check for specific error types
    if (error.message && error.message.includes('quota')) {
      return Response.json({ 
        error: 'API quota exceeded',
        fallback: "I'm currently experiencing high demand and my daily limit has been reached. Please try again tomorrow, or contact support if you need immediate assistance. In the meantime, you can still use our other features like the timer and to-do list!"
      }, { status: 429 });
    }
    
    return Response.json({ 
      error: 'Failed to get response from AI',
      fallback: "I'm having trouble connecting right now, but I'm here to help! Could you try asking your question again? If the problem persists, you can always come back later when I'm feeling better."
    }, { status: 500 });
  }
} 