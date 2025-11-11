// "use client"

// import type React from "react"

// import { useState } from "react"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
// import Link from "next/link"
// import { BookOpen } from "lucide-react"

// export default function LoginPage() {
//   const [email, setEmail] = useState("")
//   const [password, setPassword] = useState("")
//   const [isLoading, setIsLoading] = useState(false)

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault()
//     setIsLoading(true)
//     // Simulate login
//     setTimeout(() => {
//       setIsLoading(false)
//       // Redirect to chat in production
//     }, 1000)
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex items-center justify-center p-4">
//       <Card className="w-full max-w-md border-border/50 bg-card/80 backdrop-blur">
//         <CardHeader className="space-y-2">
//           <div className="flex items-center gap-2 justify-center mb-4">
//             <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
//               <BookOpen className="w-6 h-6 text-primary-foreground" />
//             </div>
//           </div>
//           <CardTitle className="text-center text-2xl">Sign In</CardTitle>
//           <CardDescription className="text-center">Sign in to your Campus Policies account</CardDescription>
//         </CardHeader>
//         <CardContent>
//           <form onSubmit={handleSubmit} className="space-y-4">
//             <div>
//               <label htmlFor="email" className="text-sm font-medium text-foreground">
//                 Email
//               </label>
//               <Input
//                 id="email"
//                 type="email"
//                 placeholder="you@university.edu"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 className="mt-2"
//                 required
//               />
//             </div>
//             <div>
//               <label htmlFor="password" className="text-sm font-medium text-foreground">
//                 Password
//               </label>
//               <Input
//                 id="password"
//                 type="password"
//                 placeholder="••••••••"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 className="mt-2"
//                 required
//               />
//             </div>
//             <Button
//               type="submit"
//               disabled={isLoading}
//               className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
//             >
//               {isLoading ? "Signing in..." : "Sign In"}
//             </Button>
//           </form>
//           <p className="text-center text-sm text-muted-foreground mt-4">
//             Don't have an account?{" "}
//             <Link href="/signup" className="text-primary hover:underline">
//               Sign up
//             </Link>
//           </p>
//         </CardContent>
//       </Card>
//     </div>
//   )
// }


"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation"; // ✅ for navigation
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { BookOpen } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      // Simulate login API call (replace with your backend endpoint later)
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // ✅ Redirect to chat page after login
      router.push("/chat");
    } catch (err) {
      setError("Invalid email or password.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex items-center justify-center p-4">
      <Card className="w-full max-w-md border-border/50 bg-card/80 backdrop-blur">
        <CardHeader className="space-y-2">
          <div className="flex items-center gap-2 justify-center mb-4">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-primary-foreground" />
            </div>
          </div>
          <CardTitle className="text-center text-2xl">Sign In</CardTitle>
          <CardDescription className="text-center">
            Sign in to your Campus Policies account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="email" className="text-sm font-medium text-foreground">
                Email
              </label>
              <Input
                id="email"
                type="email"
                placeholder="you@university.edu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-2"
                required
              />
            </div>
            <div>
              <label htmlFor="password" className="text-sm font-medium text-foreground">
                Password
              </label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-2"
                required
              />
            </div>

            {error && (
              <p className="text-red-500 text-sm text-center">{error}</p>
            )}

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
            >
              {isLoading ? "Signing in..." : "Sign In"}
            </Button>
          </form>

          <p className="text-center text-sm text-muted-foreground mt-4">
            Don’t have an account?{" "}
            <Link href="/signup" className="text-primary hover:underline">
              Sign up
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
