import React, { useState } from "react";
import axios from "axios";
import { X, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { motion, AnimatePresence } from "framer-motion";
import { Textarea } from "./ui/textarea";

export function ChatButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState("short");
  const [prompt, setPrompt] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  // New handler: autofill chat prompt with specific breed question
  const handleAutoFill = () => {
    setPrompt("What's the proper diet for a senior Labrador Retriever with joint issues?");
  };

  const getEndpoint = () => {
    if (mode === "short") return "http://10.201.59.5:8000/ask-short";
    if (mode === "medium") return "http://10.201.59.5:8000/ask-medium";
    if (mode === "long") return "http://10.201.59.5:8000/ask-long";
    return "http://10.201.59.5:8000/ask-short";
  };

  const handleSend = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setAnswer("");
    try {
      const response = await axios.post(
        getEndpoint(),
        { prompt, type: "pet" },
        { headers: { "Content-Type": "application/json" } }
      );
      setAnswer(response.data.answer);
    } catch (error) {
      setAnswer("Error fetching answer.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: 300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 300, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed top-20 right-0 h-[90vh] w-80 bg-white rounded-l-lg shadow-lg p-4 z-50"
          >
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-semibold">Pet Chat</h3>
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-600"
              >
                <X size={18} />
              </button>
            </div>
            <div className="mb-2">
              <Select value={mode} onValueChange={(v) => setMode(v)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select mode" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="short">Short</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="long">Long</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Textarea
              placeholder="Ask something about pets..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="mb-2"
            />
            <div className="flex gap-2 mb-2">
              <Button onClick={handleSend} disabled={loading}>
                {loading ? "Sending..." : "Send"}
              </Button>
              <Button variant="outline" onClick={handleAutoFill}>
                Auto Fill Query
              </Button>
            </div>
            {answer && (
              <div className="mt-4 p-2 border rounded text-sm text-gray-700">
                {answer}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 bg-[#F65075] text-white p-4 rounded-full shadow-lg z-50 hover:bg-[#F65075]/90"
      >
        <MessageSquare size={24} />
      </button>
    </>
  );
}
