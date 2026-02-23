import React from "react";
import { useEffect, useState } from "react";
import supabase from "../services/supabaseClient";

export const ChatbotForm = () => {
  const [products, setProducts] = useState("");

  async function fetchMenu() {
    const { data, error } = await supabase.from("menu_items").select();
    if (error) {
      console.error("Error fetching menu.", error);
    } else {
      setProducts(data);
    }
  }

  useEffect(() => {
    fetchMenu();
  }, []);

  const [messages, setMessages] = useState([]);

  const [question, setQuestion] = useState("");

  const onChangeQuestion = (event) => {
    setQuestion(event.target.value);
  };

  const [loading, setLoading] = useState(false);

  const instructions = `
    You are going be a helpful assistant in my online store
    
    The product list is:

    ${JSON.stringify(products, null, 2)}

    You are going to take the order products and the request to our staff. 

    Always confirm the order

    When the order is confirmed say Good Bye, and give a summary of the total!

    Format Rule: Only respond in plain text. Don't use any format like HTML or Mark Down. Don't use Bold or Italic fonts. 

    You can use emojis.

    
    `;

  const onSubmitForm = async (e) => {
    const url = import.meta.env.VITE_GEMINI_API_URL;
    const token = import.meta.env.VITE_GEMINI_API_KEY;

    const history = messages.concat();
    history.push({ role: "user", text: question });

    setMessages(history);

    e.preventDefault();

    setLoading(true);

    // History Context to the AI

    const apiHistory = history.map((item) => ({
      role: item.role,
      parts: [{ text: item.text }],
    }));
    console.log(apiHistory);

    const result = await fetch(url, {
      method: "POST",
      headers: {
        "x-goog-api-key": token,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: instructions }] },
        contents: apiHistory,
      }),
    });

    const data = await result.json();
    console.log(data);

    if (!result.ok) {
      console.error("API Error:", data);
      setLoading(false);
      return;
    }

    const answer = data.candidates[0].content.parts[0].text;
    console.log(answer);
    const response = { role: "model", text: answer };

    history.push(response);

    setMessages(history);

    setLoading(false);
  };
  return (
    <>
      <form onSubmit={onSubmitForm}>
        <label>Chat History</label>
        <div className="mt-3 mb-3 rounded-3 border">
          {messages.map((item, i) => (
            <p
              key={i}
              className={item.role == "model" ? "text-success" : "text-dark"}
            >
              {" "}
              {item.text}{" "}
            </p>
          ))}
        </div>
        {loading ? <p> Loading ... </p> : <></>}
        <input
          type="text"
          className="form-label"
          value={question}
          onChange={onChangeQuestion}
          placeholder="Ask me a question"
        />
        <button className="btn btn-success">Send</button>
      </form>
    </>
  );
};
