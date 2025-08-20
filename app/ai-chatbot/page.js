"use client";

import { useState, useRef, useEffect } from "react";
import UserProfile from "../../components/UserProfile";

export default function AIChatbotPage() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi! I'm your StudyPeach AI tutor. I can help you with any subject - math, science, history, you name it! What would you like to learn today?",
      sender: "ai",
      timestamp: new Date().toISOString()
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
  };

  const sendMessageToAPI = async (message) => {
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message }),
      });

      const data = await response.json();

      if (data.success) {
        return data.response;
      } else {
        console.error('API Error:', data.error);
        return data.fallback || "I'm having trouble connecting right now. Please try again later!";
      }
    } catch (error) {
      console.error('Network Error:', error);
      return "I'm having trouble connecting right now. Please check your internet connection and try again!";
    }
  };

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: inputText,
      sender: "user",
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);
    const currentInput = inputText;
    setInputText("");
    setIsTyping(true);

    try {
      // Check if the message matches a quick question for default answer
      const defaultAnswer = defaultAnswers[currentInput];

      let aiResponse;
      if (defaultAnswer) {
        // Add thinking delay for default answers to make it feel more natural
        await new Promise(resolve => setTimeout(resolve, 1500)); // 1.5 second thinking time
        aiResponse = defaultAnswer;
      } else {
        // Use API for other questions
        aiResponse = await sendMessageToAPI(currentInput);
      }

      const aiMessage = {
        id: Date.now() + 1,
        text: aiResponse,
        sender: "ai",
        timestamp: new Date().toISOString()
      };

      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error('Error getting AI response:', error);
      const errorMessage = {
        id: Date.now() + 1,
        text: "I'm sorry, I'm having trouble connecting right now. Please try again later!",
        sender: "ai",
        timestamp: new Date().toISOString()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const quickQuestions = [
    "Help me with math",
    "Explain photosynthesis",
    "What is the Pythagorean theorem?",
    "How do I write an essay?",
    "Explain World War II",
    "What is a chemical reaction?"
  ];

  const defaultAnswers = {
    "Help me with math": `I'd love to help you with math! 📊 Here are some ways I can assist:

**What I can help with:**
• Algebra, geometry, calculus, statistics
• Step-by-step problem solving
• Explaining mathematical concepts
• Practice problems and examples
• Homework help and test preparation

**How to get the best help:**
1. Tell me your specific math topic or problem
2. Share what grade level or course you're in
3. Let me know what part you're struggling with

**Example questions you can ask:**
• "How do I solve quadratic equations?"
• "Explain derivatives in calculus"
• "Help me with this geometry problem: [your problem]"
• "What's the difference between mean and median?"

What specific math topic would you like to work on today?`,

    "Explain photosynthesis": `Great question! Let me explain photosynthesis in a clear, easy-to-understand way. 🌱

**What is Photosynthesis?**
Photosynthesis is the process plants use to make their own food using sunlight, water, and carbon dioxide.

**The Simple Equation:**
6CO₂ + 6H₂O + light energy → C₆H₁₂O₆ + 6O₂
(Carbon dioxide + Water + Sunlight → Glucose + Oxygen)

**Step-by-Step Process:**
1. **Light Absorption**: Chlorophyll in leaves captures sunlight
2. **Water Uptake**: Roots absorb water from soil
3. **CO₂ Entry**: Carbon dioxide enters through tiny pores (stomata)
4. **Chemical Reaction**: These combine to create glucose (sugar)
5. **Oxygen Release**: Oxygen is released as a byproduct

**Why It's Important:**
• Plants get energy to grow
• Animals (including humans) get oxygen to breathe
• It's the foundation of most food chains
• Helps remove CO₂ from the atmosphere

**Fun Fact:** One large tree can produce enough oxygen for two people per day!

Would you like me to explain any specific part in more detail?`,

    "What is the Pythagorean theorem?": `The Pythagorean theorem is one of the most famous mathematical concepts! Let me break it down for you. 📐

**The Theorem:**
In a right triangle, the square of the hypotenuse equals the sum of squares of the other two sides.

**The Formula:**
a² + b² = c²

Where:
• a and b = the two shorter sides (legs)
• c = the longest side (hypotenuse)

**Visual Example:**
If you have a right triangle with legs of 3 and 4:
• 3² + 4² = c²
• 9 + 16 = c²
• 25 = c²
• c = 5

**Real-World Applications:**
• Construction and architecture
• Navigation and GPS
• Computer graphics
• Engineering design
• Finding distances on maps

**Common Pythagorean Triples:**
• 3-4-5
• 5-12-13
• 8-15-17
• 7-24-25

**Practice Tip:** Remember that this ONLY works for right triangles (triangles with a 90° angle)!

Would you like to practice with some problems or learn about its history?`,

    "How do I write an essay?": `Great question! Writing a good essay is a skill that improves with practice. Here's a step-by-step guide: ✍️

**1. Planning Phase (20% of your time)**
• Understand the prompt/question
• Brainstorm ideas
• Create an outline
• Research if needed

**2. Essay Structure:**

**Introduction (1 paragraph):**
• Hook: Grab attention with an interesting fact/question
• Background: Provide context
• Thesis statement: Your main argument/point

**Body Paragraphs (2-4 paragraphs):**
• Topic sentence: Main point of the paragraph
• Evidence: Facts, examples, quotes
• Analysis: Explain how evidence supports your point
• Transition: Connect to next paragraph

**Conclusion (1 paragraph):**
• Restate thesis (in new words)
• Summarize main points
• End with impact/call to action

**3. Writing Tips:**
• Use clear, simple language
• Vary sentence length
• Stay focused on your thesis
• Use transitions between ideas
• Write in active voice when possible

**4. Editing Checklist:**
• Check grammar and spelling
• Ensure logical flow
• Verify evidence supports claims
• Read aloud to catch errors

What type of essay are you working on? I can give more specific advice!`,

    "Explain World War II": `World War II was the largest and most devastating conflict in human history. Let me give you a comprehensive overview: 🌍

**Timeline: 1939-1945**

**Key Causes:**
• Rise of fascist dictators (Hitler, Mussolini)
• Economic depression and instability
• Failure of the League of Nations
• Unresolved issues from WWI

**Major Players:**

**Axis Powers:**
• Germany (Nazi regime under Hitler)
• Japan (Imperial expansion)
• Italy (Fascist under Mussolini)

**Allied Powers:**
• United States, United Kingdom, Soviet Union
• France, China, and many others

**Key Events:**
• **1939**: Germany invades Poland, war begins
• **1941**: Pearl Harbor attack, US enters war
• **1942**: Battle of Stalingrad begins
• **1944**: D-Day invasion of Normandy
• **1945**: Germany surrenders (May), atomic bombs dropped on Japan (August)

**Major Theaters:**
• European Theater (Holocaust, Eastern Front)
• Pacific Theater (Island hopping, naval battles)
• African Theater (Desert campaigns)

**Consequences:**
• 70-85 million deaths
• Creation of United Nations
• Beginning of Cold War
• Decolonization movements
• Technological advances

**Key Lessons:**
• Importance of international cooperation
• Dangers of unchecked authoritarianism
• Human capacity for both evil and heroism

What specific aspect would you like to explore further?`,

    "What is a chemical reaction?": `A chemical reaction is when substances interact to form new substances with different properties! Let me explain: 🧪

**Definition:**
A process where atoms rearrange to form new compounds with different chemical and physical properties.

**Key Signs of Chemical Reactions:**
• Color change
• Temperature change (heat/cold)
• Gas production (bubbling)
• Precipitate formation (solid forms)
• Light emission
• Odor change

**Types of Chemical Reactions:**

**1. Synthesis (Combination):**
A + B → AB
Example: 2H₂ + O₂ → 2H₂O (making water)

**2. Decomposition:**
AB → A + B
Example: 2H₂O → 2H₂ + O₂ (electrolysis)

**3. Single Replacement:**
A + BC → AC + B
Example: Zn + CuSO₄ → ZnSO₄ + Cu

**4. Double Replacement:**
AB + CD → AD + CB
Example: AgNO₃ + NaCl → AgCl + NaNO₃

**5. Combustion:**
Fuel + O₂ → CO₂ + H₂O + energy
Example: CH₄ + 2O₂ → CO₂ + 2H₂O

**Important Principles:**
• **Conservation of Mass**: Atoms aren't created/destroyed
• **Energy Changes**: Reactions absorb or release energy
• **Catalysts**: Speed up reactions without being consumed

**Real-World Examples:**
• Cooking food
• Digestion
• Photosynthesis
• Rusting
• Burning fuel

Would you like to explore any specific type of reaction or see more examples?`
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      {/* Header */}
      <header className="border-b border-black/[.06] dark:border-white/[.12]">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="/" className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-orange-300 via-pink-300 to-rose-300 shadow-lg overflow-hidden">
              <img src="/logo.jpg" alt="StudyPeach Logo" className="w-full h-full object-cover" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight text-foreground">StudyPeach</span>
              <span className="text-xs text-black/60 dark:text-black/60 -mt-1">AI Tutoring</span>
            </div>
          </a>
          <nav className="hidden sm:flex items-center gap-6 text-sm">
            <a href="/" className="hover:opacity-80">Features</a>
            <a href="/to-do-list" className="hover:opacity-80">To-Do List</a>
            <a href="/ai-chatbot" className="hover:opacity-80">AI ChatBot</a>
            <a href="/timer" className="hover:opacity-80">Timer</a>
            <a href="/leaderboard" className="hover:opacity-80">Leaderboard</a>
          </nav>
          <UserProfile />
        </div>
      </header>

      {/* Hero */}
      <section className="relative">
        <div className="absolute inset-0 pointer-events-none">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mt-12 h-40 rounded-3xl bg-gradient-to-r from-rose-100/60 via-amber-100/60 to-orange-100/60 dark:from-rose-500/10 dark:via-amber-500/10 dark:to-rose-500/10 blur-2xl" />
          </div>
        </div>
        <div className="relative max-w-6xl mx-auto px-6 pt-16 pb-8 sm:pt-24 sm:pb-12">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">AI ChatBot</h1>
          <p className="mt-3 text-sm sm:text-base text-black/70 dark:text-black/70 max-w-2xl">
            Get instant help with any subject. Ask questions, get explanations, and learn at your own pace with our AI tutor.
          </p>
        </div>
      </section>

      {/* Chat Interface */}
      <section className="max-w-4xl mx-auto px-6 pb-16 sm:pb-20">
        <div className="rounded-3xl border border-black/[.06] dark:border-white/[.12] bg-white/70 dark:bg-white/[.04] overflow-hidden">
          {/* Chat Header */}
          <div className="p-6 border-b border-black/[.06] dark:border-white/[.12] bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-500/10 dark:to-orange-500/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-300 via-pink-300 to-rose-300 flex items-center justify-center">
                <span className="text-lg">🍑</span>
              </div>
              <div>
                <h3 className="font-semibold">StudyPeach AI Tutor</h3>
                <p className="text-sm text-black/60 dark:text-black/60">Online • Ready to help</p>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="h-96 overflow-y-auto p-6 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-xs sm:max-w-md lg:max-w-lg px-4 py-3 rounded-2xl ${
                    message.sender === "user"
                      ? "bg-foreground text-background"
                      : "bg-white/80 dark:bg-white/10 border border-black/[.06] dark:border-white/[.12]"
                  }`}
                >
                  <p className="text-sm sm:text-base whitespace-pre-wrap">{message.text}</p>
                  <p className="text-xs opacity-60 mt-2">
                    {formatTime(message.timestamp)}
                  </p>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white/80 dark:bg-white/10 border border-black/[.06] dark:border-white/[.12] px-4 py-3 rounded-2xl">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-black/40 dark:bg-white/40 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-black/40 dark:bg-white/40 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-black/40 dark:bg-white/40 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Questions */}
          <div className="p-4 border-t border-black/[.06] dark:border-white/[.12]">
            <p className="text-sm text-black/60 dark:text-black/60 mb-3">Quick questions:</p>
            <div className="flex flex-wrap gap-2">
              {quickQuestions.map((question, index) => (
                <button
                  key={index}
                  onClick={() => setInputText(question)}
                  className="text-xs px-3 py-1.5 rounded-full border border-black/[.08] dark:border-white/[.145] hover:bg-black/[.04] dark:hover:bg-white/[.06] transition-colors"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>

          {/* Input */}
          <div className="p-4 border-t border-black/[.06] dark:border-white/[.12]">
            <div className="flex gap-3">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask me anything about your studies..."
                className="flex-1 px-4 py-3 rounded-2xl border border-black/[.08] dark:border-white/[.145] bg-white/80 dark:bg-white/10 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                disabled={isTyping}
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputText.trim() || isTyping}
                className="px-6 py-3 rounded-2xl bg-foreground text-background font-medium hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Send
              </button>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <div className="rounded-2xl border border-black/[.06] dark:border-white/[.12] p-6 bg-white/70 dark:bg-white/[.04]">
            <div className="text-2xl">🤖</div>
            <h3 className="mt-3 text-lg font-semibold">24/7 AI Support</h3>
            <p className="mt-2 text-sm text-black/70 dark:text-black/70">
              Get help anytime, anywhere. No waiting for tutors or office hours.
            </p>
          </div>
          <div className="rounded-2xl border border-black/[.06] dark:border-white/[.12] p-6 bg-white/70 dark:bg-white/[.04]">
            <div className="text-2xl">📚</div>
            <h3 className="mt-3 text-lg font-semibold">All Subjects</h3>
            <p className="mt-2 text-sm text-black/70 dark:text-black/70">
              Math, science, history, literature - I can help with any subject.
            </p>
          </div>
          <div className="rounded-2xl border border-black/[.06] dark:border-white/[.12] p-6 bg-white/70 dark:bg-white/[.04]">
            <div className="text-2xl">🎯</div>
            <h3 className="mt-3 text-lg font-semibold">Personalized Learning</h3>
            <p className="mt-2 text-sm text-black/70 dark:text-black/70">
              Adapts to your learning style and explains concepts your way.
            </p>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between">
          <a href="/" className="text-sm hover:opacity-80">← Back to Home</a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-black/[.06] dark:border-white/[.12]">
        <div className="max-w-6xl mx-auto px-6 py-8 text-sm text-black/60 dark:text-black/60 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-orange-300 via-pink-300 to-rose-300 shadow-lg overflow-hidden">
              <img src="/logo.jpg" alt="StudyPeach Logo" className="w-full h-full object-cover" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-foreground">StudyPeach</span>
              <span className="text-xs text-black/60 dark:text-black/60 -mt-1">AI Tutoring</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:opacity-80">Privacy</a>
            <a href="#" className="hover:opacity-80">Terms</a>
            <a href="mailto:hello@studypeach.com" className="hover:opacity-80">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
} 