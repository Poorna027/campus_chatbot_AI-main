// "use client"

// import { useState } from "react"
// import { Button } from "@/components/ui/button"
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
// import { Input } from "@/components/ui/input"
// import Link from "next/link"
// import { Plus, Edit2, Trash2, Menu, LogOut } from "lucide-react"

// interface Policy {
//   id: number
//   title: string
//   category: string
//   lastUpdated: string
//   status: "published" | "draft"
// }

// const MOCK_POLICIES: Policy[] = [
//   { id: 1, title: "Academic Calendar", category: "Academic", lastUpdated: "2024-09-15", status: "published" },
//   { id: 2, title: "Student Code of Conduct", category: "Student Life", lastUpdated: "2024-08-20", status: "published" },
//   { id: 3, title: "New Parking Policy", category: "Campus", lastUpdated: "2024-09-10", status: "draft" },
// ]

// export default function AdminPage() {
//   const [policies, setPolicies] = useState<Policy[]>(MOCK_POLICIES)
//   const [sidebarOpen, setSidebarOpen] = useState(false)
//   const [showNewPolicyForm, setShowNewPolicyForm] = useState(false)

//   const handleDeletePolicy = (id: number) => {
//     setPolicies(policies.filter((p) => p.id !== id))
//   }

//   return (
//     <div className="flex h-screen bg-background">
//       {/* Sidebar */}
//       <div
//         className={`${sidebarOpen ? "block" : "hidden"} md:block w-64 border-r border-border bg-sidebar text-sidebar-foreground flex flex-col`}
//       >
//         <div className="p-4 border-b border-sidebar-border flex items-center justify-between">
//           <h2 className="font-bold text-lg">Admin Panel</h2>
//           <button onClick={() => setSidebarOpen(false)} className="md:hidden">
//             <Menu className="w-5 h-5" />
//           </button>
//         </div>
//         <nav className="flex-1 p-4 space-y-2">
//           <div className="p-3 rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">Dashboard</div>
//           <div className="p-3 rounded-lg text-sm cursor-pointer hover:bg-sidebar-accent/50">Policies</div>
//           <div className="p-3 rounded-lg text-sm cursor-pointer hover:bg-sidebar-accent/50">Users</div>
//           <div className="p-3 rounded-lg text-sm cursor-pointer hover:bg-sidebar-accent/50">Analytics</div>
//           <div className="p-3 rounded-lg text-sm cursor-pointer hover:bg-sidebar-accent/50">Settings</div>
//         </nav>
//         <div className="p-3 border-t border-sidebar-border flex items-center gap-2 hover:bg-sidebar-accent/20 cursor-pointer rounded">
//           <LogOut className="w-4 h-4" />
//           <span className="text-sm">Logout</span>
//         </div>
//       </div>

//       {/* Main Content */}
//       <div className="flex-1 flex flex-col overflow-hidden">
//         {/* Header */}
//         <div className="border-b border-border bg-card p-4 flex items-center justify-between">
//           <button onClick={() => setSidebarOpen(!sidebarOpen)} className="md:hidden">
//             <Menu className="w-6 h-6" />
//           </button>
//           <h1 className="text-2xl font-bold text-foreground">Administrator Dashboard</h1>
//           <Link href="/">
//             <Button variant="ghost" size="sm">
//               Exit Admin
//             </Button>
//           </Link>
//         </div>

//         {/* Content */}
//         <div className="flex-1 overflow-y-auto p-6">
//           {/* Stats */}
//           <div className="grid md:grid-cols-3 gap-6 mb-8">
//             <Card className="border-border">
//               <CardHeader>
//                 <CardTitle className="text-sm font-medium text-muted-foreground">Total Policies</CardTitle>
//               </CardHeader>
//               <CardContent>
//                 <div className="text-3xl font-bold text-foreground">{policies.length}</div>
//               </CardContent>
//             </Card>
//             <Card className="border-border">
//               <CardHeader>
//                 <CardTitle className="text-sm font-medium text-muted-foreground">Active Users</CardTitle>
//               </CardHeader>
//               <CardContent>
//                 <div className="text-3xl font-bold text-foreground">1,234</div>
//               </CardContent>
//             </Card>
//             <Card className="border-border">
//               <CardHeader>
//                 <CardTitle className="text-sm font-medium text-muted-foreground">Questions Today</CardTitle>
//               </CardHeader>
//               <CardContent>
//                 <div className="text-3xl font-bold text-foreground">456</div>
//               </CardContent>
//             </Card>
//           </div>

//           {/* Policies Section */}
//           <Card className="border-border mb-8">
//             <CardHeader className="flex flex-row items-center justify-between">
//               <div>
//                 <CardTitle>Manage Policies</CardTitle>
//                 <CardDescription>Create, edit, and manage campus policies</CardDescription>
//               </div>
//               <Button
//                 onClick={() => setShowNewPolicyForm(!showNewPolicyForm)}
//                 className="bg-primary text-primary-foreground hover:bg-primary/90"
//               >
//                 <Plus className="w-4 h-4 mr-2" />
//                 New Policy
//               </Button>
//             </CardHeader>
//             {showNewPolicyForm && (
//               <CardContent className="border-t border-border pt-4">
//                 <div className="space-y-4 mb-4">
//                   <Input placeholder="Policy Title" className="bg-input" />
//                   <select className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground">
//                     <option>Academic</option>
//                     <option>Student Life</option>
//                     <option>Financial</option>
//                   </select>
//                   <textarea
//                     placeholder="Policy Content"
//                     rows={4}
//                     className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground"
//                   />
//                   <div className="flex gap-2">
//                     <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Publish</Button>
//                     <Button variant="outline">Save as Draft</Button>
//                   </div>
//                 </div>
//               </CardContent>
//             )}
//             <CardContent>
//               <div className="overflow-x-auto">
//                 <table className="w-full">
//                   <thead>
//                     <tr className="border-b border-border">
//                       <th className="text-left py-3 px-4 font-semibold text-foreground">Title</th>
//                       <th className="text-left py-3 px-4 font-semibold text-foreground">Category</th>
//                       <th className="text-left py-3 px-4 font-semibold text-foreground">Status</th>
//                       <th className="text-left py-3 px-4 font-semibold text-foreground">Updated</th>
//                       <th className="text-left py-3 px-4 font-semibold text-foreground">Actions</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {policies.map((policy) => (
//                       <tr key={policy.id} className="border-b border-border hover:bg-muted/50">
//                         <td className="py-3 px-4 text-foreground">{policy.title}</td>
//                         <td className="py-3 px-4 text-muted-foreground">{policy.category}</td>
//                         <td className="py-3 px-4">
//                           <span
//                             className={`text-xs font-semibold px-2 py-1 rounded ${
//                               policy.status === "published"
//                                 ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100"
//                                 : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100"
//                             }`}
//                           >
//                             {policy.status}
//                           </span>
//                         </td>
//                         <td className="py-3 px-4 text-muted-foreground text-sm">{policy.lastUpdated}</td>
//                         <td className="py-3 px-4 flex gap-2">
//                           <button className="p-1 hover:bg-muted rounded">
//                             <Edit2 className="w-4 h-4 text-primary" />
//                           </button>
//                           <button onClick={() => handleDeletePolicy(policy.id)} className="p-1 hover:bg-muted rounded">
//                             <Trash2 className="w-4 h-4 text-destructive" />
//                           </button>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             </CardContent>
//           </Card>
//         </div>
//       </div>
//     </div>
//   )
// }


"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { Plus, Edit2, Trash2, Menu, LogOut } from "lucide-react"

interface Policy {
  id: number
  title: string
  category: string
  lastUpdated: string
  status: "published" | "draft"
}

const MOCK_POLICIES: Policy[] = [
  { id: 1, title: "Academic Calendar", category: "Academic", lastUpdated: "2024-09-15", status: "published" },
  { id: 2, title: "Student Code of Conduct", category: "Student Life", lastUpdated: "2024-08-20", status: "published" },
  { id: 3, title: "New Parking Policy", category: "Campus", lastUpdated: "2024-09-10", status: "draft" },
]

export default function AdminPage() {
  const [policies, setPolicies] = useState<Policy[]>(MOCK_POLICIES)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [showNewPolicyForm, setShowNewPolicyForm] = useState(false)
  const router = useRouter()

  const handleDeletePolicy = (id: number) => {
    setPolicies(policies.filter((p) => p.id !== id))
  }

  const handleLogout = () => {
    // You could clear tokens or session data here if needed
    router.push("/") // Redirect to home
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <div
        className={`${sidebarOpen ? "block" : "hidden"} md:block w-64 border-r border-border bg-sidebar text-sidebar-foreground flex flex-col`}
      >
        <div className="p-4 border-b border-sidebar-border flex items-center justify-between">
          <h2 className="font-bold text-lg">Admin Panel</h2>
          <button onClick={() => setSidebarOpen(false)} className="md:hidden">
            <Menu className="w-5 h-5" />
          </button>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <div className="p-3 rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">Dashboard</div>
          <div className="p-3 rounded-lg text-sm cursor-pointer hover:bg-sidebar-accent/50">Policies</div>
          <div className="p-3 rounded-lg text-sm cursor-pointer hover:bg-sidebar-accent/50">Users</div>
          <div className="p-3 rounded-lg text-sm cursor-pointer hover:bg-sidebar-accent/50">Analytics</div>
          <div className="p-3 rounded-lg text-sm cursor-pointer hover:bg-sidebar-accent/50">Settings</div>
        </nav>
        <button
          onClick={handleLogout}
          className="p-3 border-t border-sidebar-border flex items-center gap-2 hover:bg-sidebar-accent/20 cursor-pointer rounded text-left"
        >
          <LogOut className="w-4 h-4" />
          <span className="text-sm">Logout</span>
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="border-b border-border bg-card p-4 flex items-center justify-between">
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="md:hidden">
            <Menu className="w-6 h-6" />
          </button>
          <h1 className="text-2xl font-bold text-foreground">Administrator Dashboard</h1>
          <Button onClick={handleLogout} variant="ghost" size="sm">
            Exit Admin
          </Button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* Stats */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Policies</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground">{policies.length}</div>
              </CardContent>
            </Card>
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-sm font-medium text-muted-foreground">Active Users</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground">1,234</div>
              </CardContent>
            </Card>
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-sm font-medium text-muted-foreground">Questions Today</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground">456</div>
              </CardContent>
            </Card>
          </div>

          {/* Policies Section */}
          <Card className="border-border mb-8">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Manage Policies</CardTitle>
                <CardDescription>Create, edit, and manage campus policies</CardDescription>
              </div>
              <Button
                onClick={() => setShowNewPolicyForm(!showNewPolicyForm)}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                <Plus className="w-4 h-4 mr-2" />
                New Policy
              </Button>
            </CardHeader>

            {showNewPolicyForm && (
              <CardContent className="border-t border-border pt-4">
                <div className="space-y-4 mb-4">
                  <Input placeholder="Policy Title" className="bg-input" />
                  <select className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground">
                    <option>Academic</option>
                    <option>Student Life</option>
                    <option>Financial</option>
                  </select>
                  <textarea
                    placeholder="Policy Content"
                    rows={4}
                    className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground"
                  />
                  <div className="flex gap-2">
                    <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Publish</Button>
                    <Button variant="outline">Save as Draft</Button>
                  </div>
                </div>
              </CardContent>
            )}

            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 font-semibold text-foreground">Title</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">Category</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">Status</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">Updated</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {policies.map((policy) => (
                      <tr key={policy.id} className="border-b border-border hover:bg-muted/50">
                        <td className="py-3 px-4 text-foreground">{policy.title}</td>
                        <td className="py-3 px-4 text-muted-foreground">{policy.category}</td>
                        <td className="py-3 px-4">
                          <span
                            className={`text-xs font-semibold px-2 py-1 rounded ${
                              policy.status === "published"
                                ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100"
                                : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100"
                            }`}
                          >
                            {policy.status}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-muted-foreground text-sm">{policy.lastUpdated}</td>
                        <td className="py-3 px-4 flex gap-2">
                          <button className="p-1 hover:bg-muted rounded">
                            <Edit2 className="w-4 h-4 text-primary" />
                          </button>
                          <button onClick={() => handleDeletePolicy(policy.id)} className="p-1 hover:bg-muted rounded">
                            <Trash2 className="w-4 h-4 text-destructive" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
