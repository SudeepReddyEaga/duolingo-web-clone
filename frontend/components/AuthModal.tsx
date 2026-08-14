"use client";

import { useState } from "react";
import { X, Sparkles } from "lucide-react";
import { loginUser, registerUser } from "@/lib/api";

interface AuthModalProps {
  onClose: () => void;
  onSuccess: () => void;
}

export default function AuthModal({ onClose, onSuccess }: AuthModalProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const fillDemo = () => {
    setEmail("learner@example.com");
    setPassword("password");
    setUsername("learner");
    setDisplayName("Learner");
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (isLogin) {
        await loginUser(email || "learner@example.com", password);
      } else {
        await registerUser({
          username: username || email.split("@")[0],
          email: email || `${username}@example.com`,
          display_name: displayName || username || "Learner",
          password,
          confirm_password: confirmPassword || password,
        });
      }
      onSuccess();
      onClose();
      window.location.reload();
    } catch (err: any) {
      setError(err.message || "Authentication failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-lg bg-[#131f24] border-2 border-[#37464f] rounded-3xl p-8 shadow-2xl text-white space-y-6 animate-in fade-in zoom-in-95 duration-200">
        {/* Top Header Controls: Close button left, SIGN UP button right - matching Screenshot 2 */}
        <div className="flex items-center justify-between">
          <button
            onClick={onClose}
            className="text-[#8097a2] hover:text-white p-2 rounded-xl hover:bg-[#182730] transition"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            onClick={() => {
              setIsLogin(!isLogin);
              setError("");
            }}
            className="px-5 py-2.5 border-2 border-[#37464f] text-[#1cb0f6] hover:bg-[#182730] rounded-2xl font-black text-xs uppercase tracking-wider transition"
          >
            {isLogin ? "SIGN UP" : "LOG IN"}
          </button>
        </div>

        {/* Modal Title - matching Screenshot 2 */}
        <h2 className="text-2xl font-black text-white text-center">
          {isLogin ? "Log in" : "Create your profile"}
        </h2>

        {/* Quick Demo Fill Credentials Button */}
        <button
          type="button"
          onClick={fillDemo}
          className="w-full py-2.5 px-3 bg-[#182730] hover:bg-[#202f36] border border-[#1cb0f6]/40 text-[#1cb0f6] font-extrabold text-xs rounded-2xl flex items-center justify-center gap-2 transition"
        >
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>Fill Demo Credentials (learner / password)</span>
        </button>

        {error && (
          <div className="p-3 bg-red-500/10 border-2 border-red-500/40 text-red-400 font-extrabold text-xs rounded-2xl text-center">
            {error}
          </div>
        )}

        {/* Login / Registration Form - matching Screenshot 2 */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <>
              <div>
                <input
                  type="text"
                  required
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="Full Name (e.g. John Doe)"
                  className="w-full px-4 py-4 rounded-2xl bg-[#182730] border-2 border-[#37464f] text-white font-extrabold text-sm placeholder-[#8097a2] focus:border-[#1cb0f6] focus:outline-none transition"
                />
              </div>

              <div>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Username"
                  className="w-full px-4 py-4 rounded-2xl bg-[#182730] border-2 border-[#37464f] text-white font-extrabold text-sm placeholder-[#8097a2] focus:border-[#1cb0f6] focus:outline-none transition"
                />
              </div>
            </>
          )}

          <div>
            <input
              type="text"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email or username"
              className="w-full px-4 py-4 rounded-2xl bg-[#182730] border-2 border-[#37464f] text-white font-extrabold text-sm placeholder-[#8097a2] focus:border-[#1cb0f6] focus:outline-none transition"
            />
          </div>

          <div className="relative">
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full px-4 py-4 rounded-2xl bg-[#182730] border-2 border-[#37464f] text-white font-extrabold text-sm placeholder-[#8097a2] focus:border-[#1cb0f6] focus:outline-none transition pr-24"
            />
            {isLogin && (
              <button
                type="button"
                onClick={() => alert("Password reset link sent to your registered email!")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-black text-[#8097a2] hover:text-[#1cb0f6] uppercase tracking-wider transition"
              >
                FORGOT?
              </button>
            )}
          </div>

          {!isLogin && (
            <div>
              <input
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm Password"
                className="w-full px-4 py-4 rounded-2xl bg-[#182730] border-2 border-[#37464f] text-white font-extrabold text-sm placeholder-[#8097a2] focus:border-[#1cb0f6] focus:outline-none transition"
              />
            </div>
          )}

          {/* Submit Button - matching Screenshot 2 */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-[#1cb0f6] hover:bg-[#1899d6] text-white font-black text-xs rounded-2xl uppercase tracking-wider border-b-4 border-[#1899d6] active:border-b-0 active:translate-y-1 transition shadow-lg disabled:opacity-50"
          >
            {loading ? "Processing..." : isLogin ? "LOG IN" : "CREATE ACCOUNT"}
          </button>
        </form>

        {/* Divider — OR — matching Screenshot 2 */}
        <div className="flex items-center gap-4 py-2">
          <div className="flex-1 h-0.5 bg-[#37464f]" />
          <span className="font-extrabold text-xs text-[#8097a2] uppercase tracking-wider">OR</span>
          <div className="flex-1 h-0.5 bg-[#37464f]" />
        </div>

        {/* Social Buttons - matching Screenshot 2 */}
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => fillDemo()}
            className="w-full py-3 bg-[#182730] border-2 border-[#37464f] hover:bg-[#202f36] text-[#1cb0f6] font-black text-xs rounded-2xl flex items-center justify-center gap-2 uppercase tracking-wider transition"
          >
            <span className="text-lg">G</span>
            <span>GOOGLE</span>
          </button>

          <button
            onClick={() => fillDemo()}
            className="w-full py-3 bg-[#182730] border-2 border-[#37464f] hover:bg-[#202f36] text-[#1cb0f6] font-black text-xs rounded-2xl flex items-center justify-center gap-2 uppercase tracking-wider transition"
          >
            <span className="text-lg font-black text-blue-500">f</span>
            <span>FACEBOOK</span>
          </button>
        </div>

        {/* Terms Disclaimer - matching Screenshot 2 */}
        <div className="text-[10px] font-semibold text-[#8097a2] text-center leading-relaxed">
          By signing in to Duolingo, you agree to our <span className="underline cursor-pointer">Terms</span> and <span className="underline cursor-pointer">Privacy Policy</span>.
        </div>
      </div>
    </div>
  );
}
